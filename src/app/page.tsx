import classNameModule from '@anthonyjeamme/classname';
import styles from './page.module.scss';
import Image from 'next/image';
const className = classNameModule(styles)

export default function Home() {
  return (
    <div {...className('Page')}>
      <div {...className('container')}>
        {
          Array.from({ length: 12 }).map((_, index) => (
            <img key={index} src={`/images/${index + 1}.jpg`} />
          ))
        }
      </div>
    </div>
  );
}
