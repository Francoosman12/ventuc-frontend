import Swal from "sweetalert2";

 
/**
 * Pop up de pregunta, se puede usar para confirmar acciones o para mostrar información que requiera una respuesta del usuario.
 * @param {*} message 
 */
export const showQuestion = (message) => {
  Swal.fire({
    title: message,
    icon: "question",
  });
};

/**
 * Pop up de error, se puede usar para mostrar mensajes de error al usuario.
 * @param {*} message 
 */
export const showError = (message) => {
  Swal.fire({
    icon: "error",
    title: message,
    footer: '<a href="#">Why do I have this issue?</a>',
  });
};

/**
 * Pop up de éxito, se puede usar para mostrar mensajes de éxito al usuario.
 * @param {*} message 
 */
export const showSucess = (message) => {
  Swal.fire({
    title: message,
    icon: "success",
    draggable: true,
  });
};

/**
 * Pop up de información, se puede usar para mostrar mensajes informativos al usuario.
 * @param {*} message 
 */
export const showinfo = (message) => {
  Swal.fire({
    title: message,
    icon: "info",
    draggable: true,
  });
};
