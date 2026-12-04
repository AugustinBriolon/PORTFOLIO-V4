import { useDarkMode } from '@/providers/dark-mode.provider';

export default function Header() {
  const { toggleDarkMode } = useDarkMode();

  return (
    <div className="grid-cols-header col-span-3 grid w-full">
      <h1 className="text-default font-bold">Augustin Briolon</h1>
      <p className="pl-x-default text-default font-medium">Software engineer, building in public</p>
      <div
        className="col-start-3 ml-auto h-4 w-4 cursor-pointer rounded-full bg-black transition-transform duration-500 hover:scale-90 dark:bg-white"
        onClick={toggleDarkMode}
      ></div>
    </div>
  );
}
