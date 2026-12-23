import { brands } from '@/content/home'
import { Img } from '@/components/ui/Img'
import { Loop } from '@/components/ui/Loop'
import s from './Brands.module.css'

export function Brands() {
  return (
    <section className={s.brands} data-section="brands" aria-labelledby="brands">
      <p id="brands">Brands I’ve designed for</p>
      <Loop seconds={45} className={s.ribbon} label="Brands I’ve designed for">
        {brands.map((b) => (
          <li key={b.file} className={b.single ? s.single : undefined}>
            {b.svg ? (
              /* eslint-disable @next/next/no-img-element */
              <>
                <img src={`/icons/logo-${b.file}-grey.svg`} alt={b.name} loading="lazy" />
                <img src={`/icons/logo-${b.file}-colour.svg`} alt="" loading="lazy" />
              </>
            ) : b.single ? <Img name={`logo-${b.file}`} alt={b.name} sizes="120px" /> : (
              <>
                <Img name={`logo-${b.file}-grey`} alt={b.name} sizes="120px" />
                <Img name={`logo-${b.file}-colour`} sizes="120px" />
              </>
            )}
          </li>
        ))}
      </Loop>
    </section>
  )
}
