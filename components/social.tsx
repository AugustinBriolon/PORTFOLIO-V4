import { useLiveClocks } from '@/hook/useLiveClocks';

const social = [
  { name: 'contact@august1.dev', url: 'mailto:contact@august1.dev' },
  { name: 'X', url: 'https://x.com/AugustinBriolon' },
  { name: 'GitHub', url: 'https://github.com/AugustinBriolon' },
  { name: 'Awwwards', url: 'https://www.awwwards.com/AugustinBriolon/' },
  { name: 'Instagram', url: 'https://instagram.com/augustin.briolon.dev/' },
];

export default function Social() {
  const { paris, visitor } = useLiveClocks();

  return (
    <div className="text-default grid-cols-section col-start-2 grid w-full gap-y-12">
      <div className="pl-x-default text-default col-start-2 row-start-2 flex flex-col justify-end font-mono tabular-nums md:col-start-1 md:row-start-1 md:pl-0">
        <div className="flex flex-nowrap items-baseline gap-x-2">
          <span className="font-medium">AGT</span>
          <span>{paris.time}</span>
          <span className="text-[8px] text-gray-500">{paris.gmtStr}</span>
        </div>
        <div className="flex flex-nowrap items-baseline gap-x-2">
          <span className="font-medium">YOU</span>
          <span>{visitor.time}</span>
          <span className="text-[8px] text-gray-500">{visitor.gmtStr}</span>
        </div>
      </div>
      <div className="pl-x-default col-start-2 flex flex-col pr-1">
        <h2 className="text-default mb-2 font-sans font-medium text-gray-500">social</h2>
        <ul className="flex w-fit flex-col">
          {social.map((item) => (
            <li key={item.name}>
              <a className="font-medium" href={item.url} rel="noopener noreferrer" target="_blank">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
