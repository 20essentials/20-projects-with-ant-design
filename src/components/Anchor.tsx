import '@/styles/Anchor.css';

export function Anchor({ currentRepo }: { currentRepo: string }) {
  return (
    <a className='am-anchor' target='_blank' href={currentRepo}>
      Go to the Project
    </a>
  );
}
