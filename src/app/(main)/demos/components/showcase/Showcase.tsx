'use client';

import style from './showcase.module.scss';

export default function ComponentShowcase({
  title,
  description,
  children
}: {
  title: string,
  description?: string,
  children: React.ReactNode
}) {
  return (
    <div className={style['showcase']}>
      <div className={style['showcase__head']}>
        <div className={style['showcase__head__title']}>
          <h1 className={style['showcase__head__title__main']}>{ title }</h1>
          {description && (
            <p className={style['showcase__head__title__description']}>{ description }</p>
          )}
        </div>
      </div>
      <div className={style['showcase__component']}>
        { children }
      </div>
    </div>
  )
}