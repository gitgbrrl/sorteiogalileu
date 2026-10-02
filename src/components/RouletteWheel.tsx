import React, { useRef, useEffect } from 'react';
import type { Aluno, VelocidadeRoleta } from '../types';
import { audioManager } from '../utils/audio';

interface RouletteWheelProps {
  alunos: Aluno[];
  alunoAlvo: Aluno | null;
  girando: boolean;
  onGiroCompleto: () => void;
  tamanho?: number;
  velocidade?: VelocidadeRoleta;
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
  velocidade = 'normal',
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

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    canvas.width = tamanho * dpr;
    canvas.height = tamanho * dpr;
    ctx.scale(dpr, dpr);

    const centroX = tamanho / 2;
    const centroY = tamanho / 2;
    const raio = tamanho / 2 - 14;

    ctx.clearRect(0, 0, tamanho, tamanho);

    if (alunos.length === 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, raio, 0, 2 * Math.PI);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.font = 'bold 20px sans-serif';
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Todos Sorteados!', centroX, centroY);
      return;
    }

    const anguloPorFatia = (2 * Math.PI) / alunos.length;

    // Sombra do círculo da roleta
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(centroX, centroY, raio, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    // Cálculo dinâmico do tamanho da fonte para máxima legibilidade de longe
    let fontSize = 'bold 12px sans-serif';
    let maxChars = 14;

    if (tamanho >= 480) {
      if (alunos.length <= 6) {
        fontSize = 'bold 28px sans-serif';
        maxChars = 20;
      } else if (alunos.length <= 10) {
        fontSize = 'bold 24px sans-serif';
        maxChars = 19;
      } else if (alunos.length <= 16) {
        fontSize = 'bold 20px sans-serif';
        maxChars = 18;
      } else if (alunos.length <= 22) {
        fontSize = 'bold 17px sans-serif';
        maxChars = 16;
      } else {
        fontSize = 'bold 15px sans-serif';
        maxChars = 15;
      }
    } else {
      if (alunos.length <= 6) {
        fontSize = 'bold 22px sans-serif';
        maxChars = 17;
      } else if (alunos.length <= 10) {
        fontSize = 'bold 18px sans-serif';
        maxChars = 16;
      } else if (alunos.length <= 16) {
        fontSize = 'bold 15px sans-serif';
        maxChars = 15;
      } else if (alunos.length <= 22) {
        fontSize = 'bold 13px sans-serif';
        maxChars = 13;
      } else {
        fontSize = 'bold 12px sans-serif';
        maxChars = 12;
      }
    }

    const paddingBorda = tamanho >= 480 ? 20 : 15;

    // Desenha as fatias
    alunos.forEach((aluno, i) => {
      const inicioFatia = anguloAtual + i * anguloPorFatia;
      const fimFatia = inicioFatia + anguloPorFatia;

      ctx.beginPath();
      ctx.moveTo(centroX, centroY);
      ctx.arc(centroX, centroY, raio, inicioFatia, fimFatia);
      ctx.closePath();

      ctx.fillStyle = CORES_FATIAS[i % CORES_FATIAS.length];
      ctx.fill();

      ctx.lineWidth = tamanho >= 480 ? 2.5 : 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.save();
      ctx.translate(centroX, centroY);
      ctx.rotate(inicioFatia + anguloPorFatia / 2);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = fontSize;

      // Sombra nítida para alta legibilidade de longe no projetor
      ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;

      let nomeExibido = aluno.nome;
      if (nomeExibido.length > maxChars) {
        nomeExibido = nomeExibido.substring(0, maxChars - 2) + '...';
      }
      ctx.fillText(nomeExibido, raio - paddingBorda, 0);
      ctx.restore();
    });

    // Círculo central decorativo
    const raioCentroMaior = tamanho >= 480 ? 40 : 28;
    const raioCentroMenor = tamanho >= 480 ? 15 : 10;

    ctx.beginPath();
    ctx.arc(centroX, centroY, raioCentroMaior, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = tamanho >= 480 ? 5 : 4;
    ctx.strokeStyle = '#6366f1';
    ctx.stroke();

    // Ponto central
    ctx.beginPath();
    ctx.arc(centroX, centroY, raioCentroMenor, 0, 2 * Math.PI);
    ctx.fillStyle = '#4f46e5';
    ctx.fill();
  };

  useEffect(() => {
    if (!girando) {
      desenhar(anguloRef.current);
    }
  }, [alunos, tamanho]);

  useEffect(() => {
    if (!girando || !alunoAlvo || alunos.length === 0) return;

    const indiceAlvo = alunos.findIndex((a) => a.id === alunoAlvo.id);
    if (indiceAlvo === -1) {
      onGiroCompleto();
      return;
    }

    const anguloPorFatia = (2 * Math.PI) / alunos.length;

    const anguloCentroFatia = indiceAlvo * anguloPorFatia + anguloPorFatia / 2;
    const anguloPonteiro = (3 * Math.PI) / 2;

    let duracaoMs = 3500;
    let voltasExtras = 5 + Math.floor(Math.random() * 2);

    if (velocidade === 'rapida') {
      duracaoMs = 1700;
      voltasExtras = 3 + Math.floor(Math.random() * 2);
    } else if (velocidade === 'lenta') {
      duracaoMs = 5800;
      voltasExtras = 8 + Math.floor(Math.random() * 2);
    }

    const anguloFinalDesejado = anguloPonteiro - anguloCentroFatia;

    const anguloBase = anguloRef.current % (2 * Math.PI);
    let delta = (anguloFinalDesejado - anguloBase) % (2 * Math.PI);
    if (delta < 0) delta += 2 * Math.PI;

    const anguloInicial = anguloRef.current;
    const anguloTotal = anguloInicial + voltasExtras * 2 * Math.PI + delta;

    const inicioTempo = performance.now();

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
        onGiroCompleto();
      }
    };

    animFrameRef.current = requestAnimationFrame(animar);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [girando, alunoAlvo, velocidade]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="absolute top-0 z-20 -mt-1 drop-shadow-md">
        <div
          className={`w-0 h-0 border-x-transparent border-b-0 filter drop-shadow-sm ${
            tamanho >= 480
              ? 'border-x-[18px] border-t-[30px] border-t-amber-500'
              : 'border-x-12 border-t-20 border-t-amber-500'
          }`}
        />
      </div>

      <canvas
        ref={canvasRef}
        style={{ width: `${tamanho}px`, height: `${tamanho}px` }}
        className="rounded-full shadow-2xl transition-all"
      />
    </div>
  );
};
