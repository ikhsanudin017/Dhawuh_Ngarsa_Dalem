import React from 'react';
import { X, Check } from 'lucide-react';
import { VEHICLE_OPTIONS, VehicleType } from '../../data/avatars';

interface VehicleSelectorModalProps {
  selectedVehicle: VehicleType;
  onSelect: (v: VehicleType) => void;
  onClose: () => void;
}

export const VehicleSelectorModal: React.FC<VehicleSelectorModalProps> = ({
  selectedVehicle,
  onSelect,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="keraton-card w-full max-w-lg rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-emas/40">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-marun">
              Eksplorasi Sumbu Filosofi
            </div>
            <h3 className="font-serif text-lg font-bold text-keraton">
              Pilih Moda Transportasi
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-sogan/70 hover:bg-sogan/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-2.5 max-h-[70vh] overflow-y-auto custom-scroll">
          <p className="text-xs text-sogan/80 mb-2">
            Gunakan kendaraan untuk menjelajah jalur luar Keraton menuju Panggung Krapyak, Alun-Alun, hingga Tugu Yogyakarta dengan lebih cepat!
          </p>
          {VEHICLE_OPTIONS.map((v) => {
            const active = selectedVehicle === v.id;
            return (
              <button
                key={v.id}
                onClick={() => {
                  onSelect(v.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between rounded-xl border-2 p-3.5 text-left transition ${
                  active
                    ? 'border-keraton bg-keraton/10 shadow-sm'
                    : 'border-emas/50 bg-white/70 hover:border-marun'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block w-3 h-3 rounded-full"
                      style={{ backgroundColor: v.color }}
                    />
                    <span className="font-bold text-sm text-sogan">{v.name}</span>
                    <span className="rounded bg-emas/30 px-2 py-0.5 text-[10px] font-bold text-sogan">
                      Kecepatan {v.speedMultiplier}x
                    </span>
                  </div>
                  <p className="text-xs text-sogan/75 mt-1">{v.description}</p>
                </div>
                {active && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-keraton text-krem">
                    <Check className="w-4 h-4" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
