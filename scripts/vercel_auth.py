#!/usr/bin/env python3
"""vercel_auth.py — kk-electric.com (YOKE) 项目自包含的 Vercel token 取用入口。

不依赖其他业务仓库；token 来自本机全局 Vercel CLI 登录态
（`~/Library/Application Support/com.vercel.cli/auth.json`）。

坑：auth.json 里的 token 会过期（expiresAt，秒级），只在 CLI 有联网动作时才续期，
后台脚本直接读文件常拿到过期 token → invalidToken。规则：任何脚本都不许自己
open(auth.json) 拿 token，一律走 get_token()，快过期时先跑 `vercel whoami` 续期。

项目常量（本项目专属，勿改成别的站点）：
  PROJECT_ID = prj_oOCW3C2f7quo3ruLres4ZuZgulNe
  TEAM_ID    = team_zpNihQv4m6nG8EPZqu079v8k
  PROJECT    = yoke-voltage-regulator / kk-electric.com
"""
import json
import os
import subprocess
import time
import urllib.error
import urllib.request

AUTH = os.path.expanduser("~/Library/Application Support/com.vercel.cli/auth.json")
SKEW = 300  # 提前 5 分钟算过期

PROJECT_ID = "prj_oOCW3C2f7quo3ruLres4ZuZgulNe"
TEAM_ID = "team_zpNihQv4m6nG8EPZqu079v8k"
PROJECT_NAME = "yoke-voltage-regulator"
DOMAIN = "kk-electric.com"


def _load():
    try:
        with open(AUTH) as f:
            return json.load(f)
    except Exception:
        return {}


def _fresh(d):
    exp = d.get("expiresAt")
    if not exp:
        return False
    return time.time() < float(exp) - SKEW


def _refresh():
    # whoami 是最轻的联网动作，CLI 会在需要时用 refreshToken 换新 token 写回 auth.json
    try:
        subprocess.run(["vercel", "whoami"], capture_output=True, timeout=60)
    except Exception:
        pass


def get_token(force=False):
    """返回当前可用 token；过期/缺失时先让 CLI 续期。失败抛 RuntimeError。"""
    d = _load()
    if force or not d.get("token") or not _fresh(d):
        _refresh()
        d = _load()
    tok = d.get("token")
    if not tok:
        raise RuntimeError("没有可用的 Vercel token（终端里跑一次 vercel login）")
    return tok


def api_get(url, timeout=20, force_retry=True):
    """GET 一个 api.vercel.com JSON 接口；401/403 时强制续期重试一次。"""
    def _once(tok):
        req = urllib.request.Request(url, headers={"Authorization": "Bearer " + tok})
        return json.load(urllib.request.urlopen(req, timeout=timeout))

    tok = get_token()
    try:
        return _once(tok)
    except urllib.error.HTTPError as e:
        if force_retry and e.code in (401, 403):
            return _once(get_token(force=True))
        raise


def production_sha():
    """返回当前生产部署的 commit sha 前 8 位与 url（只读诊断）。"""
    d = api_get(f"https://api.vercel.com/v9/projects/{PROJECT_ID}?teamId={TEAM_ID}")
    prod = d.get("targets", {}).get("production", {})
    meta = prod.get("meta", {}) or {}
    return (meta.get("githubCommitSha", "")[:8], prod.get("url", ""))
