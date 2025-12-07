import { useState } from "react";
import Modal from "./Modal";

export default function App() {
  const [show, setShow] = useState(false);

  return (
    <div className="p-10">
      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => setShow(true)}
      >
        Open Modal
      </button>

      <Modal show={show} onClose={() => setShow(false)}>
        <h2 className="text-xl font-bold">This is a modal popup!</h2>
        <p className="mt-2">You can put anything here.</p>
      </Modal>
    </div>
  );
}
