import {useState, useEffect} from 'react'
import './App.css'

function App() {
  const [menuData, setMenuData] = useState([])
  const [activeTab, setActiveTab] = useState(0)
  const [cartItems, setCartItems] = useState({})

  useEffect(() => {
    const getMenuData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()
      setMenuData(data)
    }
    getMenuData()
  }, [])

  if (menuData.length === 0) {
    return <p>Loading...</p>
  }

  const categories = menuData[0].table_menu_list
  const activeCategory = categories[activeTab]
  const dishes = activeCategory.category_dishes

  const incrementItem = id => {
    setCartItems(prev => {
      const updated = {...prev}
      updated[id] = (updated[id] || 0) + 1
      return updated
    })
  }

  const decrementItem = id => {
    setCartItems(prev => {
      const updated = {...prev}
      if (!updated[id]) return updated

      if (updated[id] === 1) {
        delete updated[id]
      } else {
        updated[id] -= 1
      }

      return updated
    })
  }

  const totalCount = Object.values(cartItems).reduce((sum, val) => sum + val, 0)

  return (
    <div>
      {/* HEADER */}
      <div className="header">
        <h1>{menuData[0].restaurant_name}</h1>

        <div className="header-right">
          <p>My Orders</p>
          <span className="cart-count">{totalCount}</span>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs">
        {categories.map((each, index) => (
          <button
            type="button"
            key={each.menu_category_id}
            onClick={() => setActiveTab(index)}
            className={`tab-btn ${activeTab === index ? 'active-tab' : ''}`}
          >
            {each.menu_category}
          </button>
        ))}
      </div>

      {/* DISHES */}
      <div>
        {dishes.map(eachDish => (
          <div key={eachDish.dish_id} className="dish-card">
            <div className="dish-left">
              <div className="dish-header">
                <div
                  className={
                    eachDish.dish_Type === 1 ? 'veg-badge' : 'nonveg-badge'
                  }
                >
                  <div className="inner-circle"> </div>
                </div>

                <h3 className="dish-name">{eachDish.dish_name}</h3>
              </div>

              <p className="dish-price">
                {eachDish.dish_currency} {eachDish.dish_price}
              </p>

              <p className="dish-desc">{eachDish.dish_description}</p>

              <p className="calories">{eachDish.dish_calories} calories</p>

              {!eachDish.dish_Availability && (
                <p className="not-available">Not available</p>
              )}

              {eachDish.dish_Availability && (
                <div className="counter">
                  <button
                    type="button"
                    onClick={() => decrementItem(eachDish.dish_id)}
                  >
                    -
                  </button>

                  <p>{cartItems[eachDish.dish_id] || 0}</p>

                  <button
                    type="button"
                    onClick={() => incrementItem(eachDish.dish_id)}
                  >
                    +
                  </button>
                </div>
              )}

              {eachDish.addonCat && eachDish.addonCat.length > 0 && (
                <p className="custom-text">Customizations available</p>
              )}
            </div>

            <img
              src={eachDish.dish_image}
              alt={eachDish.dish_name}
              className="dish-image"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
