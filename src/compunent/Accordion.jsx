import { Children, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
const data = [
  {
    id: 1,
    title: "Accordion One",
    text: "  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus quae fuga totam recusandae voluptate minus id aliquam possimus minima reprehenderit inventore fugiat voluptatem sequi, maiores accusantium animi doloribus similique tempore.",
  },
  {
    id: 2,
    title: "Accordion Two",
    text: "  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus quae fuga totam recusandae voluptate minus id aliquam possimus minima reprehenderit inventore fugiat voluptatem sequi, maiores accusantium animi doloribus similique tempore.",
  },
  {
    id: 3,
    title: "Accordion Three",
    text: "  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus quae fuga totam recusandae voluptate minus id aliquam possimus minima reprehenderit inventore fugiat voluptatem sequi, maiores accusantium animi doloribus similique tempore.",
  },
];

function Accordion() {
  const [open, setOpen] = useState(null);
  const handelOpen=(id)=>( setOpen(id===open?null:id))
  return (
    <>
      <div className="accordion">
        {data.map((item) => (
          <AcordionItem 
          key={item.id}
                      id={item.id}
           title={item.title}
            open={open} 
          
            handelOpen={handelOpen}
            >
            {item.text}
          </AcordionItem>



        ))}
      </div>
    </>
  );
}

export default Accordion;
function AcordionItem({ id,title, open,  children ,handelOpen}) {
  const isOpen = id === open;
  return (
    <div className={`accordion-item ${isOpen ? "accordion__expanded" : ""}`}>
      <div className="accordion-item__header" onClick={() =>handelOpen(id)}>
        <div>{title} </div>
        <ChevronDownIcon
          className="accordion-item__chevrondownicon"
          // style={{
          //   width:"1.2rem",
          //   transition:"all 0.2s ease-out",
          //   rotate:isOpen?"180deg":"0deg"
          // }}
        />
      </div>
      <div className="accordion-item__content">{children}</div>
    </div>
  );
}
