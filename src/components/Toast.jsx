export default function Toast({ onUndo }) {
  return (
    <div className="toast">
      <span role="status">삭제됨</span>
      <button type="button" onClick={onUndo}>되돌리기</button>
    </div>
  );
}
