

function App() {

  return (
    <div className=" flex flex-col items-center"> 
    <div className="mb-8">
      <h1 className="text-5xl">Our Blog</h1>
    </div> {/* first row */}
    
    <div className="flex">
      <div className="w-sm p-4 flex flex-col items-center bg-amber-500">
        <div className="w-full">
          <img className="w-full" src="https://i.pinimg.com/736x/fb/23/33/fb2333f16a5bd990c0d0f224237a6751.jpg" alt="Auzzie the Bee" />
        </div>
        <h2>About Auzzie</h2>
        <p className="text-center">Auzzie is a curious little bee who loves exploring, helping others, collecting sparkly things, and buzzing through new places.</p>
        <p>Fri Sept 26 2025</p>
        <button className="bg-slate-600 text-white py-1 px-5">Read More</button>
      </div> {/* first coloumn */}
      <div className="w-sm p-4 flex flex-col items-center bg-amber-500">
        <div className="w-full h-150 overflow-x-hidden">
          <img className="w-full" src="https://is.zobj.net/image-server/v1/images?r=yUtv6Nxp3UFl_mxzz0MZxTeNVZBfnvEAbz9cC6_TuY8rZYhJsCr1ylzK9x9jx06d1Ma0PxciGbrFL8vUlIFumS0ZcMGVqkwT8QLNXqxSVbWS8HkD7nK4NR7sXieCRULZaOBUBMOPC_Wrc-LNysEhB7DypNq4gp-SG09GbtiphNEo0WWE7MAcfPz_2bZSRdN4YJfa6ymQS-HaiRXTmV0YF7apFjRIN2ztuizj2Q" alt="Mizu the Axolotl" />
        </div>
        <h2>About Mizu</h2>
        <p className="text-center">Mizu is a joyful axolotl who loves gliding through water, chasing bubbles, exploring caves, and brightening every corner with a splash.</p>
        <p>Fri Sept 26 2025</p>
        <button className="bg-slate-600 text-white py-1 px-5">Read More</button>
      </div> {/* second coloumn */}
      <div className="w-sm p-4 flex flex-col items-center bg-amber-500">
        <div className="w-full h-150 overflow-x-hidden">
          <img className="w-full" src="https://i.pinimg.com/736x/e3/a6/a5/e3a6a56f9fbb8941d77738d9a3b3cdfe.jpg" alt="Zazu the Parrot" />
        </div>
        <h2>About Zazu</h2>
        <p className="text-center">Zazu is a playful parrot who loves soaring high, mimicking sounds, making friends, and collecting shiny little treasures.</p>
        <p>Fri Sept 26 2025</p>
        <button className="bg-slate-600 text-white py-1 px-5">Read More</button>
      </div> {/* third coloumn */}
    </div> {/* second row */}
    </div>
  )
}

export default App
