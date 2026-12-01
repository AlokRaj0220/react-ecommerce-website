const footerHTML=`<footer class="section-footer">
              <div class="footer-container container">
                <div class="content_1">
                  <img src="/ALOKStore.png" alt="Logo">
                  <p>welcome to Alok Store, your ultimate destination for cutting-edge gadgets!</p>
                  <img src="/cards.png" alt="cards logo">
                </div>
                <div class="content_2">
                  <h4>Shopping</h4>
                  <a href="/products.html">Computer Store</a>
                  <a href="/products.html">Laptop Store</a>
                  <a href="/products.html">Accessories</a>
                  <a href="/products.html">Sales & Discount</a>
                </div>
                <div class="content_3">
                  <h4>Experience</h4>
                  <a href="/contact.html">Contact Us</a>
                  <a href="/index.html#about">Delivery</a>
                  <a href="/index.html#about">Return and Exchange</a>
                  <a href="/src/addToCart.html">Cart & Checkout</a>
                </div>
                <div class="content_4">
                  <h4>News Letter</h4>
                  <p>be the first to know about new <br> arrivals,sales & promos!</p>
                  <div class="f-mail">
                    <input type="email" placeholder="Enter Your Email"><i class="bx bx-envelope"></i>
                  </div>
                  <hr>
                </div>
              </div>
              <div class="f-design">
                <div class="f-design-txt">
                  <p>Get Connected With Alok Store</p>
                </div>
              </div>
            </footer>`;

            const footerElem=document.querySelector(".section-footer");
            if (footerElem && !footerElem.querySelector(".footer-container")) {
              footerElem.insertAdjacentHTML("afterbegin",footerHTML);
            }