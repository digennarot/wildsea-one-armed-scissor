/**
 * ECC – REGISTRO
 * --------------
 * Legge i componenti dai flag di un documento (o dai suoi dati grezzi) e li istanzia
 * come DataModel validati. I componenti non validi vengono scartati con un avviso,
 * così un dato corrotto non blocca mai la Plancia.
 */
import { MODULE_ID } from "../config.mjs";
import { COMPONENT_MODELS } from "./components.mjs";

/**
 * @param {foundry.abstract.Document|object} docOrData  Documento o dati sorgente
 * @param {keyof COMPONENT_MODELS} kind                 Tipo di componente
 * @returns {foundry.abstract.DataModel[]}
 */
export function getComponents(docOrData, kind) {
  const Model = COMPONENT_MODELS[kind];
  if (!Model) throw new Error(`${MODULE_ID} | Tipo di componente sconosciuto: ${kind}`);

  const raw = foundry.utils.getProperty(docOrData, `flags.${MODULE_ID}.components.${kind}`) ?? [];
  const out = [];
  for (const data of raw) {
    try {
      out.push(new Model(data, { strict: true }));
    } catch (err) {
      console.warn(`${MODULE_ID} | Componente "${kind}" non valido in ${docOrData.name ?? docOrData._id}`, err);
    }
  }
  return out;
}

/** Trova un singolo componente per id. */
export function getComponent(docOrData, kind, id) {
  return getComponents(docOrData, kind).find((c) => c.id === id) ?? null;
}

/** Vero se il documento porta almeno un componente del tipo indicato. */
export function hasComponents(docOrData, kind) {
  return (foundry.utils.getProperty(docOrData, `flags.${MODULE_ID}.components.${kind}`)?.length ?? 0) > 0;
}

/**
 * Aggiunge (o sostituisce per id) un componente su un documento esistente.
 * Utile per estendere l'avventura dal mondo senza toccare il codice.
 */
export async function setComponent(document, kind, data) {
  const Model = COMPONENT_MODELS[kind];
  const component = new Model(data, { strict: true });
  const list = foundry.utils.deepClone(document.getFlag(MODULE_ID, `components.${kind}`) ?? []);
  const index = list.findIndex((c) => c.id === component.id);
  if (index >= 0) list[index] = component.toObject();
  else list.push(component.toObject());
  return document.setFlag(MODULE_ID, `components.${kind}`, list);
}
