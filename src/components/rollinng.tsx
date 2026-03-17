function rolling(max: number, shift: number) {

    const numbers = Array.from({ length: max + 1 }, (_, i) => i)

    return (
        <>
            <span
                style={{ transform: `translateY(-${shift * 36}px)` }}
                className="flex flex-col gap-4 text-white text-sm font-semibold bg-[#7d7f7e] rounded-md shadow-[-6px_-6px_15px_#ffff,_3px_3px_15px_#000000] transition-transform duration-300 w-fit h-fit px-5 py-6 font-roboto-mono">
                {numbers.map((n) => (

                    <div className="flex " key={n}>
                        <span className={`size-15 -right-1.5 -translate-y-5 absolute ${n == shift ? "opacity-100 scale-105 duration-500" : "opacity-0 scale-75 -translate-y-10 duration-300"} transition-all shadow-[inset_0_2px_8px_rgba(0,0,0,0.5),_-5px_-5px_12px_#ffffff,0px_0px_10px_#000000] rounded-full bg-transparent backdrop-contrast-[1.2] backdrop-brightness-85`}></span>

                        <span className={`${n == shift ? "scale-115 font-bold" : ""} transition-all duration-300`}>{n}</span>
                    </div>
                ))}
            </span>
        </>
    )
}

export default rolling