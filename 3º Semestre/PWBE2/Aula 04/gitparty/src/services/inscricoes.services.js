const prisma = require ("../data/prisma");

const limiteParticipantes = async (usuariOId, eventoId) => {
    const evento = await prisma.eventos.findUnique({
        where: { id : eventoId },
        include: {
            inscricoes: true
        }
    });

    const numeroParticipantes = evento.inscricoes.filter(inscricao => inscricao.status == "CONFIRMADA").length;

    console.log(numeroParticipantes);
};

module.exports = {
    limiteParticipantes
}