export function initializeSurvey({ document, window }) {
  const form = document.getElementById('satisfaction-form');
  const help = document.getElementById('pdf-help');
  const print = () => window.print();
  const savePdf = () => {
    help.hidden = false;
    window.print();
  };
  const clear = () => {
    if (window.confirm('¿Deseas borrar todas las respuestas del formulario?')) {
      form.reset();
    }
  };

  document.getElementById('print-button').addEventListener('click', print);
  document.getElementById('save-pdf-button').addEventListener('click', savePdf);
  document.getElementById('clear-button').addEventListener('click', clear);
  return { clear, print, savePdf };
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  initializeSurvey({ document, window });
}
