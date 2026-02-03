import { useState, useMemo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const nums = new Array(30_00_000).fill(0).map((_, i) => {
  return {
    index: i,
    isMagicalNum: i === 29_00_000
  }
})

function App() {
  const [count, setCount] = useState(0)
  const [numbers, setnumbers] = useState(nums)

  // const magicalNum = nums.find(i => i.isMagicalNum === true)



  const magicalNum = useMemo(() => numbers.find(i => i.isMagicalNum === true), [numbers])

  return (
    <>
      <div>
        <div>this is the magical num {magicalNum.index}</div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={
          () => {
            setCount((count) => count + 1);
            if (count == 9) {
              setnumbers(new Array(10_00_000).fill(0).map((_, i) => {
                return {
                  index: i,
                  isMagicalNum: i === 1_00_000
                }
              }))
            }

          }}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
