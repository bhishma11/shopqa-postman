\# ShopQA - E-commerce API Test Suite



Postman API testing framework for e-commerce platforms.



\## API Endpoints Tested



| Method | Endpoint | Description |

|--------|----------|-------------|

| GET | /products | Get all products |

| GET | /products/{id} | Get single product |

| POST | /carts | Create shopping cart |

| POST | /carts/{id}/items | Add item to cart |

| GET | /carts/{id} | Get cart details |

| DELETE | /carts/{id}/items/{itemId} | Remove item |

| POST | /orders | Create order |



\## Quick Start



```bash

\# Clone repo

git clone https://github.com/bhishma11/shopqa-postman



\# Run tests with Newman

newman run ShopQA\_Collection.json -e Environment.json

