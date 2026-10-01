import React, { useRef, useEffect } from 'react';
import type { Aluno } from '../types';
import { audioManager } from '../utils/audio';

interface RouletteWheelProps {
  alunos: Aluno[];
  alunoAlvo: Aluno | null;
  girando: boolean;
  onGiroCompleto: () => void;
  tamanho?: number;
}

const CORES_FATIAS = [
  '#6366f1', // Indigo
  '#ec4899', // Pink
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#8b5cf6', // Purple
  '#06b6d4', // Cyan
  '#f97316', // Orange
  '#14b8a6', // Teal
  '#e11d48', // Rose
];

export const RouletteWheel: React.FC<RouletteWheelProps> = ({
  alunos,
  alunoAlvo,
  girando,
  onGiroCompleto,
  tamanho = 380,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const anguloRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);
  const ultimoTickSegmentoRef = useRef<number>(-1);

  // Desenha a roleta no ângulo atual
  const desenhar = (anguloAtual: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centroX = tamanho / 2;
    const centroY = tamanho / 2;
    const raio = tamanho / 2 - 14;

    ctx.clearRect(0, 0, tamanho, tamanho);

    if (alunos.length === 0) {
      // Estado vazio ou finalizado
      ctx.beginPath();
      ctx.arc(centroX, centroY, raio, 0, 2 * Math.PI);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.font = 'bold 16px sans-serif';
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Todos Sorteados!', centroX, centroY);
      return;
    }

    const anguloPorFatia = (2 * Math.PI) / alunos.length;

    // Sombra do círculo da roleta
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(centroX, centroY, raio, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    // Desenha as fatias
    alunos.forEach((aluno, i) => {
      const inicioFatia = anguloAtual + i * anguloPorFatia;
      const fimFatia = inicioFatia + anguloPorFatia;

      ctx.beginPath();
      ctx.moveTo(centroX, centroY);
      ctx.arc(centroX, centroY, raio, inicioFatia, fimFatia);
      ctx.closePath();

      // Cor da fatia
      ctx.fillStyle = CORES_FATIAS[i % CORES_FATIAS.length];
      ctx.fill();

      // Linha divisória
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Texto do nome do aluno na fatia
      ctx.save();
      ctx.translate(centroX, centroY);
      ctx.rotate(inicioFatia + anguloPorFatia / 2);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = alunos.length > 20 ? 'bold 10px sans-serif' : 'bold 12px sans-serif';

      // Abrevia se for muito longo
      let nomeExibido = aluno.nome;
      if (nomeExibido.length > 14) {
        nomeExibido = nomeExibido.substring(0, 12) + '...';
      }
      ctx.fillText(nomeExibido, raio - 16, 0);
      ctx.restore();
    });

    // Círculo central decorativo
    ctx.beginPath();
    ctx.arc(centroX, centroY, 28, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#6366f1';
    ctx.stroke();

    // Ponto central
    ctx.beginPath();
    ctx.arc(centroX, centroY, 10, 0, 2 * Math.PI);
    ctx.fillStyle = '#4f46e5';
    ctx.fill();
  };

  // Efeito para desenhar quando parado
  useEffect(() => {
    if (!girando) {
      desenhar(anguloRef.current);
    }
  }, [alunos, tamanho]);

  // Efeito da animação de giro
  useEffect(() => {
    if (!girando || !alunoAlvo || alunos.length === 0) return;

    const indiceAlvo = alunos.findIndex((a) => a.id === alunoAlvo.id);
    if (indiceAlvo === -1) {
      onGiroCompleto();
      return;
    }

    const anguloPorFatia = (2 * Math.PI) / alunos.length;

    // No topo (ponteiro em 270 graus / 3PI/2 radianos ou -PI/2)
    // O ponteiro fica no topo (3 * PI / 2)
    // Ângulo onde o centro da fatia coincide com o ponteiro:
    // (anguloAtual + indiceAlvo * anguloPorFatia + anguloPorFatia / 2) % 2PI = 3*PI/2
    const anguloCentroFatia = indiceAlvo * anguloPorFatia + anguloPorFatia / 2;
    const anguloPonteiro = (3 * Math.PI) / 2;

    const voltasExtras = 5 + Math.floor(Math.random() * 3); // 5 a 7 voltas completas
    const anguloFinalDesejado = anguloPonteiro - anguloCentroFatia;

    // Normaliza para que o movimento seja sempre contínuo para frente
    const anguloBase = anguloRef.current % (2 * Math.PI);
    let delta = (anguloFinalDesejado - anguloBase) % (2 * Math.PI);
    if (delta < 0) delta += 2 * Math.PI;

    const anguloInicial = anguloRef.current;
    const anguloTotal = anguloInicial + voltasExtras * 2 * Math.PI + delta;

    const duracaoMs = 3800; // 3.8s de giro dramático
    const inicioTempo = performance.now();

    // Função de desaceleração suave (Ease Out Quart / Quint)
    const easeOutQuart = (x: number): number => {
      return 1 - Math.pow(1 - x, 4);
    };

    const animar = (tempoAtual: number) => {
      const decorrido = tempoAtual - inicioTempo;
      const progresso = Math.min(1, decorrido / duracaoMs);
      const ease = easeOutQuart(progresso);

      const novoAngulo = anguloInicial + (anguloTotal - anguloInicial) * ease;
      anguloRef.current = novoAngulo;
      desenhar(novoAngulo);

      // Calcula segmento atual no ponteiro para tocar o tick mecânico
      const anguloRelativo = ((3 * Math.PI) / 2 - novoAngulo) % (2 * Math.PI);
      const normalizado = anguloRelativo < 0 ? anguloRelativo + 2 * Math.PI : anguloRelativo;
      const segmentoAtual = Math.floor(normalizado / anguloPorFatia);

      if (segmentoAtual !== ultimoTickSegmentoRef.current) {
        ultimoTickSegmentoRef.current = segmentoAtual;
        audioManager.playTick();
      }

      if (progresso < 1) {
        animFrameRef.current = requestAnimationFrame(animar);
      } else {
        // Finalizado
        onGiroCompleto();
      }
    };

    animFrameRef.current = requestAnimationFrame(animar);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [girando, alunoAlvo]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Ponteiro Triangular no topo apontando para baixo */}
      <div className="absolute top-0 z-20 -mt-1 drop-shadow-md">
        <div className="w-0 h-0 border-x-12 border-x-transparent border-t-20 border-t-amber-500 border-b-0 filter drop-shadow-sm" />
      </div>

      {/* Canvas da Roleta */}
      <canvas
        ref={canvasRef}
        width={tamanho}
        height={tamanho}
        className="rounded-full shadow-lg"
      />
    </div>
  );
};
