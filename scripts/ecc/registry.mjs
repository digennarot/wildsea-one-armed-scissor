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
