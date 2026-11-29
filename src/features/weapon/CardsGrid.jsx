function CardsGrid ({renderCard, items, onSelectCard}){
    return(
        <div className='flex flex-wrap justify-start gap-2 w-190 h-185 overflow-y-auto scrollbar-thin scrollbar-thumb-hover'>  
            {items.map(m => 
                (<button key={m.id} className="min-w-60 h-90 cursor-pointer select-none hover:border-hover hover:border hover:rounded-lg" onClick={() => onSelectCard(m)}>
                    {renderCard(m)}
                </button>))}
        </div>   
    )
}

export default CardsGrid