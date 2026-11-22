/**
 * Script de inicialización y carga inicial (seed) en Neon PostgreSQL.
 * Ejecutar con: npm run db:init (requiere DATABASE_URL en .env o entorno).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { neon } from '@neondatabase/serverless';
import { hashPassword } from '../src/lib/auth.js';

function loadLocalEnv() {
  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadLocalEnv();

  const databaseUrl = String(process.env.DATABASE_URL || '').trim();
  if (!databaseUrl) {
    console.log('');
    console.log('=== Inicialización de Neon PostgreSQL (Market-Pet) ===');
    console.log(
      'No se detectó la variable DATABASE_URL en .env ni en el entorno.'
    );
    console.log('');
    console.log('Pasos para conectarte gratis a Neon:');
    console.log('1. Crea un proyecto gratuito en https://neon.tech/');
    console.log(
      '2. Copia el "Connection String" (postgres://...) de tu base de datos.'
    );
    console.log(
      '3. Crea un archivo .env en la raíz del proyecto tomando .env.example como base:'
    );
    console.log(
      '   DATABASE_URL=postgres://usuario:password@host.neon.tech/neondb?sslmode=require'
    );
    console.log('   SESSION_SECRET=tu_clave_aleatoria_larga_de_servidor');
    console.log('4. Ejecuta nuevamente: npm run db:init');
    console.log('');
    process.exit(1);
  }

  const sql = neon(databaseUrl);

  console.log('1. Creando tablas en Neon PostgreSQL desde db/schema.sql...');
  const schemaPath = resolve(process.cwd(), 'db/schema.sql');
  const schemaRaw = readFileSync(schemaPath, 'utf8');
  const statements = schemaRaw
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) =>
      s
        .split(/\r?\n/)
        .filter((line) => !line.trim().startsWith('--'))
        .join('\n')
        .trim()
    )
    .filter(Boolean);

  for (const stmt of statements) {
    await sql.query(stmt);
  }
  console.log(
    `   ✓ ${statements.length} sentencias DDL ejecutadas correctamente.`
  );

  console.log(
    '2. Cargando catálogo oficial desde src/content/productos/*.json...'
  );
  const productsDir = resolve(process.cwd(), 'src/content/productos');
  const files = readdirSync(productsDir).filter((f) => f.endsWith('.json'));

  for (const file of files) {
    const raw = readFileSync(join(productsDir, file), 'utf8');
    const p = JSON.parse(raw);

    await sql`
      INSERT INTO productos (
        id, sku, nombre, marca, categoria, categoria_slug, especie,
        precio, precio_original, stock, imagen, activo
      ) VALUES (
        ${p.id},
        ${p.sku},
        ${p.name},
        ${p.brand || 'Market-Pet'},
        ${p.category},
        ${p.categorySlug},
        ${p.petType},
        ${Number(p.price)},
        ${p.originalPrice ? Number(p.originalPrice) : null},
        ${Number.isFinite(Number(p.stock)) ? Number(p.stock) : 10},
        ${typeof p.image === 'string' ? p.image : null},
        TRUE
      )
      ON CONFLICT (id) DO UPDATE SET
        sku = EXCLUDED.sku,
        nombre = EXCLUDED.nombre,
        marca = EXCLUDED.marca,
        categoria = EXCLUDED.categoria,
        categoria_slug = EXCLUDED.categoria_slug,
        especie = EXCLUDED.especie,
        precio = EXCLUDED.precio,
        precio_original = EXCLUDED.precio_original,
        stock = EXCLUDED.stock,
        imagen = EXCLUDED.imagen,
        activo = TRUE,
        actualizado_en = NOW()
    `;
  }
  console.log(`   ✓ ${files.length} productos sincronizados en PostgreSQL.`);

  console.log('3. Asegurando usuario demo Constanza Silva Morales...');
  const demoPasswordHash = hashPassword('DemoMarketPet2026!');
  const demoUsers = await sql`
    INSERT INTO usuarios (nombre, email, password_hash, rut, telefono, rol)
    VALUES (
      ${'Constanza Silva Morales'},
      ${'constanza.demo@marketpet.cl'},
      ${demoPasswordHash},
      ${'18.765.432-7'},
      ${'+56 9 8765 4321'},
      ${'cliente'}
    )
    ON CONFLICT (email) DO UPDATE SET
      nombre = EXCLUDED.nombre,
      rut = EXCLUDED.rut,
      telefono = EXCLUDED.telefono
    RETURNING id
  `;

  if (demoUsers[0]?.id) {
    const demoUserId = demoUsers[0].id;
    const existingAddresses =
      await sql`SELECT id FROM direcciones WHERE usuario_id = ${demoUserId} LIMIT 1`;
    if (existingAddresses.length === 0) {
      await sql`
        INSERT INTO direcciones (usuario_id, alias, region, comuna, calle_numero, depto, notas, es_principal)
        VALUES (
          ${demoUserId},
          ${'Casa Demo'},
          ${'metropolitana'},
          ${'Providencia'},
          ${'Av. Providencia 1234'},
          ${'Depto 502'},
          ${'Dejar en conserjería con don Carlos'},
          TRUE
        )
      `;
    }
  }
  console.log('   ✓ Usuario demo y dirección principal configurados.');
  console.log('¡Base de datos Neon PostgreSQL lista para Market-Pet!');
}

main().catch((err) => {
  console.error('Error inicializando Neon PostgreSQL:', err);
  process.exit(1);
});
