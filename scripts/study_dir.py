"""Locate one course under the user's home. Only --create writes directories."""
import argparse
from pathlib import Path
import re
import sys


def locate(course, create=False):
    if (not course.strip() or course != course.strip() or course.endswith('.')
            or re.search(r'[<>:"/\\|?*\x00-\x1f]', course)
            or re.fullmatch(r'CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9]', course.split('.')[0], re.I)):
        raise ValueError('请使用简短的课程名，不要传入路径或特殊文件名。')
    home = Path.home().resolve(strict=True)
    root = home / '抢救式速通'
    dest = root / course
    skill = Path(__file__).resolve().parents[1]
    for folder in (root, dest):
        if (folder.is_symlink() or folder.resolve() != folder
                or folder == skill or skill in folder.parents
                or any((p / '.git').exists() for p in (folder, *folder.parents))):
            raise ValueError('位置指向其他目录、Skill 或代码仓库，请另选私人目录。')
        if folder.exists() and not folder.is_dir():
            raise ValueError('已有同名文件，请另选目录。')
    if create:
        for folder in (root, dest):
            folder.mkdir(mode=0o700, exist_ok=True)
    return dest


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('course')
    parser.add_argument('--create', action='store_true')
    args = parser.parse_args()
    try:
        print(locate(args.course, args.create))
    except (ValueError, OSError, RuntimeError) as exc:
        sys.exit(str(exc))
