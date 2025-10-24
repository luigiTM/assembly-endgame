import clsx from 'clsx';

export default function Language({
  name,
  backgroundColor,
  color,
  isLost,
}: {
  name: string;
  backgroundColor: string;
  color: string;
  isLost: boolean;
}) {
  const className = clsx('chip', isLost && 'lost');
  const styles = {
    backgroundColor,
    color,
  };
  return (
    <span className={className} style={styles}>
      {name}
    </span>
  );
}
