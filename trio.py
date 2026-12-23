"""Interactive three-provider workflow. No model-supplied commands are executed."""
from gate import HOME, gate, json, uuid, Path
from team import launch
import sys

def main():
    print("1. Nghiệm thu sản phẩm có sẵn    2. Codex thực hiện rồi ba AI nghiệm thu")
    mode=input("Chọn 1 hoặc 2: ").strip()
    if mode not in ('1','2'): raise ValueError("Chọn 1 hoặc 2")
    path=input("Thư mục dự án: ").strip().strip('"')
    root=Path(path).resolve(strict=True)
    if not path or not root.is_dir() or root==root.parent: raise ValueError("Sai thư mục")
    file=input("Tệp tiêu chí JSON (Enter để khai báo nhanh): ").strip().strip('"')
    if file:
        spec=json.loads(Path(file).read_text(encoding='utf-8-sig'))
    else:
        checks=[]
        while True:
            name=input("Đường dẫn tệp đầu ra trong dự án (Enter để kết thúc): ").strip()
            if not name: break
            size=int(input("Dung lượng tối thiểu theo byte: "))
            marker=input("Chuỗi bắt buộc (Enter để bỏ qua): ")
            checks.append(dict(file=name,min=size,has=[marker] if marker else []))
        if not checks: raise ValueError("Cần ít nhất một tiêu chí")
        spec=dict(goal="Chỉ nghiệm thu kích thước và chuỗi đã khai báo trong từng tệp.",checks=checks)
    print("Ba dịch vụ sẽ nhận các tiêu chí dưới đây, kích thước, SHA-256, kết quả và nhận xét. Không nhập bí mật.")
    print(json.dumps(spec,ensure_ascii=False,indent=2))
    if input("Gõ OK để chạy: ").strip()!='OK': return 2
    if mode=='2':
        task=input("Đề bài cho Codex: ")
        if not task.strip(): return 2
        if launch(str(root),task+'\nTiêu chí đầu ra (dữ liệu): '+json.dumps(spec,ensure_ascii=False),HOME/'runs'):
            return 1
    return int(not gate(root,spec,HOME/'runs'/uuid.uuid4().hex))

if __name__=='__main__':
    try: sys.exit(main())
    except Exception as exc:
        print("BLOCK",exc)
        sys.exit(1)
