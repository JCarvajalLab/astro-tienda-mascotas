-- Esquema relacional PostgreSQL (Neon) para Market-Pet
-- Incluye usuarios, direcciones, productos, órdenes (boleta electrónica y tracking) e ítems de orden.

CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  rut VARCHAR(15),
  telefono VARCHAR(30),
  rol VARCHAR(20) NOT NULL DEFAULT 'cliente',
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS direcciones (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  alias VARCHAR(60) DEFAULT 'Casa',
  region VARCHAR(60) NOT NULL,
  comuna VARCHAR(80) NOT NULL,
  calle_numero VARCHAR(200) NOT NULL,
  depto VARCHAR(60),
  notas VARCHAR(250),
  es_principal BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS productos (
  id VARCHAR(100) PRIMARY KEY,
  sku VARCHAR(40) UNIQUE NOT NULL,
  nombre VARCHAR(180) NOT NULL,
  marca VARCHAR(80) NOT NULL DEFAULT 'Market-Pet',
  categoria VARCHAR(80) NOT NULL,
  categoria_slug VARCHAR(80) NOT NULL,
  especie VARCHAR(40) NOT NULL,
  precio INTEGER NOT NULL CHECK (precio >= 0),
  precio_original INTEGER CHECK (precio_original >= 0),
  stock INTEGER NOT NULL DEFAULT 10 CHECK (stock >= 0),
  imagen VARCHAR(255),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ordenes (
  id SERIAL PRIMARY KEY,
  codigo_orden VARCHAR(30) UNIQUE NOT NULL,
  folio_boleta VARCHAR(30) UNIQUE NOT NULL,
  usuario_id INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
  nombre_cliente VARCHAR(120) NOT NULL,
  rut_cliente VARCHAR(15) NOT NULL,
  email_cliente VARCHAR(160) NOT NULL,
  telefono_cliente VARCHAR(30) NOT NULL,
  region_entrega VARCHAR(60) NOT NULL,
  comuna_entrega VARCHAR(80) NOT NULL,
  direccion_entrega VARCHAR(200) NOT NULL,
  depto_entrega VARCHAR(60),
  notas_entrega VARCHAR(250),
  metodo_envio VARCHAR(30) NOT NULL,
  metodo_pago VARCHAR(30) NOT NULL,
  cupon_codigo VARCHAR(30),
  subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
  descuento_cupon INTEGER NOT NULL DEFAULT 0 CHECK (descuento_cupon >= 0),
  descuento_pago INTEGER NOT NULL DEFAULT 0 CHECK (descuento_pago >= 0),
  costo_envio INTEGER NOT NULL DEFAULT 0 CHECK (costo_envio >= 0),
  monto_neto INTEGER NOT NULL CHECK (monto_neto >= 0),
  monto_iva INTEGER NOT NULL CHECK (monto_iva >= 0),
  total INTEGER NOT NULL CHECK (total >= 0),
  estado_pago VARCHAR(30) NOT NULL DEFAULT 'pagado',
  estado_envio VARCHAR(30) NOT NULL DEFAULT 'confirmado',
  codigo_seguimiento VARCHAR(40) UNIQUE NOT NULL,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS items_orden (
  id SERIAL PRIMARY KEY,
  orden_id INTEGER NOT NULL REFERENCES ordenes(id) ON DELETE CASCADE,
  producto_id VARCHAR(100) NOT NULL REFERENCES productos(id),
  nombre_producto VARCHAR(180) NOT NULL,
  precio_unitario INTEGER NOT NULL CHECK (precio_unitario >= 0),
  cantidad INTEGER NOT NULL CHECK (cantidad >= 1 AND cantidad <= 99),
  subtotal_item INTEGER NOT NULL CHECK (subtotal_item >= 0)
);
