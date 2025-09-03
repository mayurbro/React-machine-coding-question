export function Modal({ id, header, body, footer, handlePopBtn }) {
  return (
    <div className="modal" id={id || "Modal"}>
      <div className="modal-content">
        <div className="header">
          <span className="close-modal-icon" onClick={handlePopBtn}>
            &times;
          </span>
          <h2>{header ? header : "Header"}</h2>
        </div>

        <div className="body">
          {body ? (
            body
          ) : (
            <div>
              <p>Modal body</p>
            </div>
          )}
        </div>

        <div className="footer">{footer ? footer : <h2>Footer</h2>}</div>
      </div>
    </div>
  );
}
