import React from 'react';
import Filho from './Filho';

const Pai = () => {
  const x = 13;
  const y = 100;

  return (
    <>
      <Filho a={x} b={y} />
      <Filho a={x + 100} b={y + 200} />
    </>
  );
};

export default Pai;