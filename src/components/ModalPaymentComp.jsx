import {
  Modal,
  ModalBody,
} from "flowbite-react";
import { FcApproval } from "react-icons/fc";
import { IoCloseSharp } from "react-icons/io5";

export default function ModalPaymentComp({ open, handleCloseModalPayment }) {
  return (
    <Modal show={open} size="md" onClose={() => handleCloseModalPayment()} popup>
      <ModalBody>
        <div className="flex justify-start">
          <IoCloseSharp className="cursor-pointer" onClick={() => handleCloseModalPayment()} />
        </div>
        <div className="text-center">
          <FcApproval className="mx-auto mb-4 h-14 w-14 text-green-500 dark:text-green-400" />
          <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
            Payment successful!
          </h3>
        </div>
      </ModalBody>
    </Modal>
  );
}