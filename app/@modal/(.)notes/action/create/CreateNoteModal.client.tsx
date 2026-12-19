"use client";

import { useRouter } from "next/navigation";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./CreateNoteModal.module.css";

const CreateNoteModal = () => {
  const router = useRouter();
  const closeModal = () => router.back();

  return (
    <Modal onClose={closeModal}>
      <h2 className={css.title}>New note</h2>
      <p className={css.subtitle}>Capture a thought, task or reminder.</p>
      {/* после сохранения просто закрываем модалку — список обновится сам */}
      <NoteForm onCancel={closeModal} onSuccess={closeModal} />
    </Modal>
  );
};

export default CreateNoteModal;
