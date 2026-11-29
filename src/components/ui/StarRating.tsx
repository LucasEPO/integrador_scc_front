import { Fragment } from 'react';

const VALUES = [5, 4, 3, 2, 1] as const;

export function StarRating({ name = 'rating' }: { name?: string }) {
  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="text-[.9rem] font-bold">
        Sua nota <span className="text-violet">*</span>
      </legend>
      <div className="relative mt-1 inline-flex flex-row-reverse justify-end gap-0.5 [&_input:checked~label]:text-violet [&_input:focus-visible+label]:rounded-md [&_input:focus-visible+label]:outline-2 [&_input:focus-visible+label]:outline-violet [&_label:hover]:text-violet [&_label:hover~label]:text-violet">
        {VALUES.map((v) => (
          <Fragment key={v}>
            <input type="radio" className="sr-only" name={name} id={`${name}-${v}`} value={v} required />
            <label
              htmlFor={`${name}-${v}`}
              title={v === 1 ? '1 estrela' : `${v} estrelas`}
              className="cursor-pointer p-0.5 text-[32px] leading-none text-line transition-colors"
            >
              <span className="sr-only">{v === 1 ? '1 estrela' : `${v} estrelas`}</span>
              <span aria-hidden="true">★</span>
            </label>
          </Fragment>
        ))}
      </div>
    </fieldset>
  );
}
