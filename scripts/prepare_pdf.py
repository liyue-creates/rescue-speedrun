"""Local, reusable PDF reading copies. Requires Python 3.9+ and PyMuPDF >= 1.24.3."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import tempfile
from urllib.parse import quote

try:
    import pymupdf
except ImportError:
    sys.exit("Install PyMuPDF >= 1.24.3 in your Python environment, or use a PDF reader.")


def prepare(src, root):
    digest = hashlib.sha256()
    with src.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            digest.update(chunk)
    key = digest.hexdigest()
    stem = re.sub(r'[^\w-]', '_', src.stem)[:48] or 'pdf'
    dest = root / (stem + '-' + key[:16])
    if dest.exists():
        info = json.loads((dest / 'source.json').read_text(encoding='utf8'))
        if (info['sha256'] != key or not (dest / '原文.md').is_file()
                or not all((dest / f'p{i:04}.png').is_file() for i in range(1, info['pages'] + 1))):
            raise ValueError('底稿不完整，请换一个输出目录，原稿已保留')
        print('复用', dest.name)
        return
    with pymupdf.open(str(src)) as doc, tempfile.TemporaryDirectory(dir=root) as tmp:
        if doc.needs_pass or not doc.is_pdf or not len(doc):
            raise ValueError('请提供可阅读的未加密 PDF')
        out = Path(tmp) / 'book'
        out.mkdir()
        lines = ['# ' + src.name, '', '按 PDF 文件页序提取。图表、公式及多栏顺序请对照原页。']
        review = []
        for n, page in enumerate(doc, 1):
            img = f'p{n:04}.png'
            scale = min(2.0, 2400 / max(page.rect.width, page.rect.height))
            page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False).save(str(out / img))
            raw = page.get_text('text', sort=True).strip()
            lines.extend(['', f'## 第 {n} 页', ''])
            if not raw or '\ufffd' in raw or '□□' in raw:
                review.append(n)
                lines.extend(['**文字缺失或异常，需对照原页识读。**', ''])
            if raw:
                lines.extend(['    ' + line for line in raw.splitlines()])
            lines.extend(['', f'![第 {n} 页原图]({img})'])
        info = dict(name=src.name, sha256=key, pages=len(doc), check=review)
        (out / '原文.md').write_text('\n'.join(lines) + '\n', encoding='utf8')
        (out / 'source.json').write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding='utf8')
        out.rename(dest)
        print('已提取', dest.name, '请核对原页', review)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('-o', type=Path, required=True)
    parser.add_argument('files', nargs='+', type=Path)
    args = parser.parse_args()
    args.o.mkdir(parents=True, exist_ok=True)
    failed = False
    for src in args.files:
        try:
            prepare(src, args.o)
        except Exception as exc:
            print(src.name, exc, file=sys.stderr)
            failed = True
    lines = ['# PDF 底稿索引', '', '自动生成，保留历次版本。跨资料笔记请另存为 索引.md。', '']
    for path in sorted(args.o.glob('*/source.json')):
        info = json.loads(path.read_text(encoding='utf8'))
        lines.append(f"- [{info['name']}]({quote(path.parent.name)}/原文.md) · {info['pages']} 页 · {info['sha256'][:12]} · 需读图核查 {info['check']}")
    (args.o / 'PDF索引.md').write_text('\n'.join(lines) + '\n', encoding='utf8')
    return int(failed)


if __name__ == '__main__':
    sys.exit(main())
