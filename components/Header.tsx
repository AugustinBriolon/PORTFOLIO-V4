import { useAppContext } from '@/utils/contexts';

export default function Header() {
  const { toggleDarkMode } = useAppContext();

  return (
    <div className="col-span-3 grid w-full grid-cols-[180px_1fr_180px]">
      <h1 className="font-bold">Augustin Briolon</h1>
      <p className="pl-x-double-default font-medium">Creative web developer</p>
      <div
        className="col-start-3 ml-auto h-4 w-4 cursor-pointer rounded-full bg-black transition-transform duration-500 hover:scale-90 dark:bg-white"
        onClick={toggleDarkMode}
      ></div>
    </div>
  );
}
