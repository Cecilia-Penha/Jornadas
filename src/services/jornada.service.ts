import { readExcelFile } from "../utils/readExcel";


interface Evento{
  utm_source: string;
  utm_campaign: string;
  utm_medium: string;
  utm_content: string;
  sessionId: string;
  createdAt: string;
}

export function getJornadas(): Record<string, Evento[]> {
    const data = readExcelFile() as Evento[];
    //agrupar por id
    const group: Record<string, Evento[]> = data.reduce<Record<string, Evento[]>>(
        (acc, item) => {
            if (!item.sessionId) return acc;
            if (!acc[item.sessionId]) {
                acc[item.sessionId] = [];
            }
            acc[item.sessionId]!.push(item);
            return acc;
        },
        {}
    );
    //processa jornadas
    const jornadas: Record<string, Evento[]> = {};
    for (const sessionId in group) {
        // ordenar por createdAt
        const eventos = (group[sessionId] ?? []).filter((e): e is Evento => !!e).sort(
            (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );

        if (eventos.length === 0) continue;
        const primeiro = eventos[0];
        const ultimo = eventos[eventos.length - 1];
        const meio: Evento[] = [];
        const visto = new Set<string>();

        //eventos meio
        for (let i = 1; i < eventos.length - 1; i++) {
            const e = eventos[i];
            if (!e) continue;
            const canalKey = `${e.utm_source}|${e.utm_medium}|${e.utm_campaign}`;
            if (!visto.has(canalKey)) {
                meio.push(e);
                visto.add(canalKey);
            }
        }

        //monta jornada
        const jornadaFinal: Evento[] = [primeiro, ...meio, ultimo].filter(
            (e): e is Evento => !!e
            );

            jornadas[sessionId] = jornadaFinal;
        }
        


        return jornadas;
        
}


    

