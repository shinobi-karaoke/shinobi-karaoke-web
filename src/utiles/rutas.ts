/** Ruta pública de la página: «/funciones.html» → «/funciones», «/index.html» → «/». */
export const rutaPublica = (pathname: string): string =>
  pathname.replace(/(\/index)?(\.html)?\/?$/, '') || '/'
