import Icon from '@/components/ui/Icon';

interface ChannelOption {
  value: string;
  icon: string;
  iconFilled?: boolean;
  iconTone: string;
  title: string;
  note: string;
  noteClass: string;
  defaultChecked?: boolean;
}

const channels: ChannelOption[] = [
  {
    value: 'whatsapp',
    icon: 'chat',
    iconFilled: true,
    iconTone: 'text-tertiary',
    title: 'عبر واتساب',
    note: 'فوري ومجاني',
    noteClass: 'text-tertiary font-semibold',
    defaultChecked: true,
  },
  {
    value: 'sms',
    icon: 'sms',
    iconTone: 'text-secondary',
    title: 'رسالة نصية SMS',
    note: 'على شبكة المحمول',
    noteClass: 'text-outline',
  },
];

/** اختيار طريقة استقبال رمز التحقق */
export default function OtpChannelSelector() {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-label-md text-on-surface-variant mb-2">طريقة استقبال رمز التحقق:</legend>
      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
        {channels.map((c) => (
          <label
            key={c.value}
            className="flex items-center justify-between gap-2 p-3.5 rounded-xl cursor-pointer bg-surface-container-lowest hover:bg-surface-container-low transition-all has-checked:bg-surface-container-low has-checked:ring-2 has-checked:ring-primary/30"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon name={c.icon} filled={c.iconFilled} className={`${c.iconTone} text-[24px] shrink-0`} />
              <span className="flex flex-col">
                <span className="text-label-md text-on-surface">{c.title}</span>
                <span className={`text-label-sm ${c.noteClass}`}>{c.note}</span>
              </span>
            </span>
            <input
              type="radio"
              name="otp_channel"
              value={c.value}
              defaultChecked={c.defaultChecked}
              className="w-4 h-4 accent-primary shrink-0"
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}