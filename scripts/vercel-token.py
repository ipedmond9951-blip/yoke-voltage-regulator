#!/usr/bin/env python3
"""vercel-token.py — 输出当前可用的 Vercel token（CLI 形态，供 shell 脚本取用）。

用法：
  python3 scripts/vercel-token.py            # 需要时自动续期
  python3 scripts/vercel-token.py --force    # 强制续期（API 报 invalidToken 后用）

shell 标准写法：
  TOKEN="$(python3 "$(dirname "$0")/vercel-token.py")"
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from vercel_auth import get_token  # noqa: E402


def main():
    force = "--force" in sys.argv
    try:
        print(get_token(force=force))
    except RuntimeError as e:
        print(f"ERR: {e}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
