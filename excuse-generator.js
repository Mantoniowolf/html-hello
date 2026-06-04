#!/usr/bin/env node

const who = ["Mi perro", "Mi abuela", "El cartero", "Mi vecino", "Un extraterrestre"];
const action = ["se comio", "rompio", "perdio", "olvido", "mojo"];
const what = ["mi tarea", "el informe", "las llaves", "la presentacion", "la reunion"];
const when = ["hoy", "ayer", "esta manana", "anoche", "hace un rato"];

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function generateExcuse() {
  const randomWho = who[Math.floor(Math.random() * who.length)];
  const randomAction = action[Math.floor(Math.random() * action.length)];
  const randomWhat = what[Math.floor(Math.random() * what.length)];
  const randomWhen = when[Math.floor(Math.random() * when.length)];
  const excuse = randomWho + " " + randomAction + " " + randomWhat + " " + randomWhen + ".";
  console.log(excuse);
}

generateExcuse();
