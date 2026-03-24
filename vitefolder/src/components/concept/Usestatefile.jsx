import React, { useState } from 'react'

export const Usestatefile = () => {
  const [myname,setMyname] = useState('lydia')
  // const [countingincrease,setCountingincrease] = useState(0);

  // function lydia() {
  //   setCountingincrease(countingincrease +2)
  // }

  // function decreasefunction() {
  //   setCountingincrease(countingincrease-1)
  // }

  function changingname() {
    setMyname('sasi')
  }



  return (
    <div>
      {myname}
      <button onClick={changingname}>sasi</button>
      {/* {countingincrease}
      <button onClick={lydia}>Add</button>
      <button onClick={decreasefunction}>Minus</button> */}
    </div>
  )
}
