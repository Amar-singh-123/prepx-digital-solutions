import Swal from "sweetalert2";

const baseConfig = {
  background: "#101116",
  color: "#F2F2F2",
  backdrop: "rgba(4, 5, 8, 0.82)",
  buttonsStyling: false,
  allowOutsideClick: true,
  allowEscapeKey: true,
  customClass: {
    container: "prepx-swal-container",
    popup: "prepx-swal-popup",
    title: "prepx-swal-title",
    htmlContainer: "prepx-swal-text",
    confirmButton: "prepx-swal-confirm",
    cancelButton: "prepx-swal-cancel",
  },
};

export const showSuccessAlert = (title: string, text: string) =>
  Swal.fire({
    ...baseConfig,
    icon: "success",
    iconColor: "#22D3EE",
    title,
    text,
    confirmButtonText: "Done",
  });

export const showErrorAlert = (title: string, text: string) =>
  Swal.fire({
    ...baseConfig,
    icon: "error",
    iconColor: "#F87171",
    title,
    text,
    confirmButtonText: "Try Again",
  });

export const showWarningAlert = (title: string, text: string) =>
  Swal.fire({
    ...baseConfig,
    icon: "warning",
    iconColor: "#A78BFA",
    title,
    text,
    confirmButtonText: "OK",
  });

export const showInfoAlert = (title: string, text: string) =>
  Swal.fire({
    ...baseConfig,
    icon: "info",
    iconColor: "#A78BFA",
    title,
    text,
    confirmButtonText: "Got It",
  });
