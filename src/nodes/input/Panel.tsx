"use client";

interface InputPanelProps {
  config: Record<string, unknown>;
  onChange: (config: Record<string, unknown>) => void;
}

export function InputPanel({ config, onChange }: InputPanelProps) {
  const value = (config.value as string) ?? "";

  return (
    <div className="flex flex-col gap-3 p-4">
      <label className="text-sm font-medium text-zinc-700">입력 값</label>
      <textarea
        className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        rows={5}
        placeholder="텍스트 또는 URL을 입력하세요"
        value={value}
        onChange={(e) => onChange({ ...config, value: e.target.value })}
      />
      <p className="text-xs text-zinc-400">
        이 블록의 출력은 입력 값 그대로 다음 블록에 전달됩니다.
      </p>
    </div>
  );
}
