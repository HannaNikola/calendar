import { ModalWrapper } from "./ModalWrapper";

type ConfirmDeleteModalProps = {
  isOpen: boolean;
  title?: string;
  message: string;
  onClose: () => void;
  onConfirm: () => void;
};

export const ConfirmDeleteModal = ({
  isOpen,
  title = "DELETE",
  message,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) => {
  if (!isOpen) return null;

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      className="flex w-[350px] top-17 right-5 p-5"
    >
      <div className="w-full">
        <div className="flex flex-col items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-grey-light">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f87171"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </div>

          <p className="mt-3 text-medium font-semibold">{title}</p>
          <p className="text-center text-black-medium">{message}</p>
        </div>

        <div className="mt-4 flex justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded bg-grey-button px-3 py-1 hover:bg-sky-100"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded bg-alert-button px-3 py-1 text-white hover:bg-alert-button-hover"
          >
            Confirm
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};


