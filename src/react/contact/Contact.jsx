import React from "react";

import styled from "styled-components";
import "./contact.css";
import { getCartProductFromLS } from "../../getProducts";
import { updatedCartValue } from "../../updatedCartValue";
export const Contact=()=>{
    let cartProducts = getCartProductFromLS();
    updatedCartValue(cartProducts)
    
const Wrapper=styled.section`
    padding: 5rem 0 0 0;
    text-align: center;

    .contact_body {
      margin-top: 2rem;
}
    
    
  `;
return(
    <Wrapper>
        <h2 className="contact_heading">Contact Us</h2>

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3392.2894833748915!2d85.8002307!3d20.249870899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a7a3b9692fff%3A0x87cd0a356bbc39ce!2sITER%2C%20Siksha%20&#39;O&#39;%20Anusandhan!5e1!3m2!1sen!2sin!4v1769868926778!5m2!1sen!2sin" width="100%" height="450" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>

<div className="contact_body">
    <div className="contact_form">
        <form action="https://formspree.io/f/mwvbdvln" method="POST" className="contact-inputs">
            <input type="text" placeholder="username" name="username" required autoComplete="off"
            />
            <input type="text" name="Email" placeholder="Email" autoComplete="off" required
            />

            <textarea name="Message" id="" cols="30" rows="10" required autoComplete="off" placeholder="enter your message">
            </textarea>

            <input type="submit" value="send"/>
        </form>
    </div>
</div>

    </Wrapper>
)
}

//   .contact_form {
//         max-width: 50rem;
//         margin: auto;
// }
//         .contact-inputs {
//           display: flex;
//           flex-direction: column;
//           gap: 3rem;
// }
//           input[type="submit"] {
//             cursor: pointer;
//             transition: all 0.2s;
// }

    //     &:hover {
    //           background-color: ${({ theme }) => theme.colors.white};
    //           border: 1px solid ${({ theme }) => theme.colors.btn};
    //           color: ${({ theme }) => theme.colors.btn};
    //           transform: scale(0.9);
    //         }
    //       }
    //     }
    //   }
    // }