import { getJornadas } from "./services/jornada.service";

console.log(JSON.stringify(getJornadas(), null, 2));