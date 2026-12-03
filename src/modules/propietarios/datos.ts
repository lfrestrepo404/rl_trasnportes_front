// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS (ficticios) de propietarios.
// Campos: exactamente los de RF-PRO-001 (requerimientos funcionales).
// En la tabla solo se muestran datos no sensibles (guía de diseño, 2.1).
// ─────────────────────────────────────────────────────────────

export interface Propietario {
  id: number
  tipoIdentificacion: string // RF no define el catálogo de tipos: texto libre
  numeroIdentificacion: string // "Número de identificación o NIT"
  nombres: string
  apellidos: string
  fechaNacimiento: string // 'AAAA-MM-DD'
  fechaExpedicion: string // fecha de expedición del documento, 'AAAA-MM-DD'
  direccion: string
  ciudad: string
  celular: string
  correo: string
  seguridadSocial: string // "Información de seguridad social, cuando aplique"
  vehiculos: string[] // placas asociadas; se asignan desde el módulo de vehículos
  activo: boolean // RF-PRO-001: el propietario puede ser desactivado
}

/** Nombre para mostrar: "Nombres Apellidos". */
export function nombreCompleto(p: Pick<Propietario, 'nombres' | 'apellidos'>) {
  return `${p.nombres} ${p.apellidos}`.trim()
}

export const PROPIETARIOS: Propietario[] = [
  { id: 1, tipoIdentificacion: 'CC', numeroIdentificacion: '79845123', nombres: 'Luis Fernando', apellidos: 'Restrepo', fechaNacimiento: '1972-04-18', fechaExpedicion: '1990-05-02', direccion: 'Cra. 43A # 18 Sur-135', ciudad: 'Medellín', celular: '310 456 7890', correo: 'lfrestrepo@correo.com', seguridadSocial: '', vehiculos: ['TSK482', 'WFD917'], activo: true },
  { id: 2, tipoIdentificacion: 'CC', numeroIdentificacion: '43567890', nombres: 'Martha Lucía', apellidos: 'Gómez', fechaNacimiento: '1978-09-03', fechaExpedicion: '1996-10-11', direccion: 'Cl. 127 # 15-40', ciudad: 'Bogotá', celular: '315 234 5678', correo: 'mlgomez@correo.com', seguridadSocial: '', vehiculos: ['WFD917'], activo: true },
  { id: 3, tipoIdentificacion: 'CC', numeroIdentificacion: '19876543', nombres: 'Álvaro', apellidos: 'Cifuentes Duarte', fechaNacimiento: '1964-03-11', fechaExpedicion: '1982-04-02', direccion: 'Av. Calle 26 # 68C-61', ciudad: 'Bogotá', celular: '601 745 3322', correo: 'acifuentes@correo.com', seguridadSocial: '', vehiculos: ['SXT205', 'UPL630', 'KLM318'], activo: true },
  { id: 4, tipoIdentificacion: 'CC', numeroIdentificacion: '1020345678', nombres: 'Carlos Andrés', apellidos: 'Mejía', fechaNacimiento: '1988-01-27', fechaExpedicion: '2006-02-09', direccion: 'Cl. 5 # 38-25', ciudad: 'Cali', celular: '300 987 6543', correo: 'camejia@correo.com', seguridadSocial: '', vehiculos: ['UPL630'], activo: true },
  { id: 5, tipoIdentificacion: 'CC', numeroIdentificacion: '71234567', nombres: 'Jorge Iván', apellidos: 'Castaño', fechaNacimiento: '1969-11-30', fechaExpedicion: '1987-12-14', direccion: 'Cra. 27 # 36-14', ciudad: 'Bucaramanga', celular: '312 111 2233', correo: '', seguridadSocial: '', vehiculos: [], activo: false },
  { id: 6, tipoIdentificacion: 'CE', numeroIdentificacion: '567890', nombres: 'Andrés Felipe', apellidos: 'Ruiz', fechaNacimiento: '1985-06-22', fechaExpedicion: '2015-08-01', direccion: 'Cra. 53 # 76-120', ciudad: 'Barranquilla', celular: '318 765 4321', correo: 'afruiz@correo.com', seguridadSocial: '', vehiculos: ['GHT774'], activo: true },
  { id: 7, tipoIdentificacion: 'CC', numeroIdentificacion: '52987654', nombres: 'Sandra Milena', apellidos: 'Torres', fechaNacimiento: '1980-02-14', fechaExpedicion: '1998-03-20', direccion: 'Cl. 19 # 8-34', ciudad: 'Pereira', celular: '317 222 3344', correo: 'smtorres@correo.com', seguridadSocial: '', vehiculos: ['RTV561'], activo: true },
  { id: 8, tipoIdentificacion: 'CC', numeroIdentificacion: '17345678', nombres: 'Rodrigo', apellidos: 'Becerra Rojas', fechaNacimiento: '1961-05-29', fechaExpedicion: '1979-06-15', direccion: 'Km 5 vía Puerto López', ciudad: 'Villavicencio', celular: '608 662 1100', correo: 'rbecerra@correo.com', seguridadSocial: '', vehiculos: ['MNB209', 'QWE845'], activo: true },
  { id: 9, tipoIdentificacion: 'CC', numeroIdentificacion: '98765432', nombres: 'Héctor Fabio', apellidos: 'Londoño', fechaNacimiento: '1975-08-09', fechaExpedicion: '1993-09-15', direccion: 'Cra. 23 # 65-12', ciudad: 'Manizales', celular: '311 333 4455', correo: '', seguridadSocial: '', vehiculos: ['ZXC102'], activo: true },
  { id: 10, tipoIdentificacion: 'CC', numeroIdentificacion: '1098765432', nombres: 'Paola Andrea', apellidos: 'Vargas', fechaNacimiento: '1992-12-05', fechaExpedicion: '2010-12-20', direccion: 'Bocagrande Cra. 3 # 6-80', ciudad: 'Cartagena', celular: '320 444 5566', correo: 'pavargas@correo.com', seguridadSocial: '', vehiculos: [], activo: false },
  { id: 11, tipoIdentificacion: 'CC', numeroIdentificacion: '80123456', nombres: 'Diego Alejandro', apellidos: 'Pérez', fechaNacimiento: '1983-03-28', fechaExpedicion: '2001-04-10', direccion: 'Cl. 60 # 4-15', ciudad: 'Ibagué', celular: '313 555 6677', correo: 'daperez@correo.com', seguridadSocial: '', vehiculos: ['POI663'], activo: true },
  { id: 12, tipoIdentificacion: 'CC', numeroIdentificacion: '39456123', nombres: 'Gloria Inés', apellidos: 'Ramírez', fechaNacimiento: '1966-07-16', fechaExpedicion: '1984-08-03', direccion: 'Cl. 10 # 32-45', ciudad: 'Medellín', celular: '314 666 7788', correo: '', seguridadSocial: '', vehiculos: ['KLM318'], activo: true },
  { id: 13, tipoIdentificacion: 'CC', numeroIdentificacion: '35678901', nombres: 'Beatriz Elena', apellidos: 'Sarmiento', fechaNacimiento: '1970-01-19', fechaExpedicion: '1988-02-05', direccion: 'Autopista Norte Km 21', ciudad: 'Chía', celular: '601 889 4400', correo: 'besarmiento@correo.com', seguridadSocial: '', vehiculos: ['LKJ927', 'HGF338'], activo: true },
  { id: 14, tipoIdentificacion: 'CC', numeroIdentificacion: '1032456789', nombres: 'Julián David', apellidos: 'Montoya', fechaNacimiento: '1995-10-02', fechaExpedicion: '2013-10-25', direccion: 'Cra. 5 # 12-30', ciudad: 'Neiva', celular: '316 777 8899', correo: 'jdmontoya@correo.com', seguridadSocial: '', vehiculos: ['DSA415'], activo: true },
]
