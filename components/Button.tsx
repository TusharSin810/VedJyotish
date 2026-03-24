export const PrimaryButton = ({children, onClick}:{
    children : React.ReactNode,
    onClick : () => void
}) => {
    return(
        <button onClick={onClick} 
        className="
        px-9 py-3
        text-sm font-bold tracking-wider text-white
        rounded-xl cursor-pointer
        bg-linear-to-br from-heading via-accent to-amber-500
        shadow-[0_4px_20px_rgba(180,83,9,0.35)]
    
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-[0_6px_25px_rgba(180,83,9,0.5)]
        active:scale-95
        animate-fade-up animate-delay-400"
        >
            {children}
        </button>
    )
}

export const OutlineButton = ({children, onClick}:{
    children : React.ReactNode,
    onClick : () => void
}) => {
    return(
        <button onClick={onClick} 
            className="
         md:inline-flex items-center justify-center
         cursor-pointer
         px-5 py-1.5
         text-sm font-semibold tracking-wide

         rounded-2xl
         border border-accent

         text-body
         bg-white/40 backdrop-blur-sm

          transition-all duration-300 ease-out

         hover:bg-primary
         hover:border-accent
         hover:text-body
         hover:shadow-[0_4px_18px_rgba(180,83,9,0.25)]

          active:scale-95"
        >
            {children}
        </button>
    )
}

