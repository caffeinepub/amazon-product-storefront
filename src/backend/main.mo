import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type Product = {
    id : Nat;
    title : Text;
    description : Text;
    price : Text;
    imageUrl : Text;
    amazonLink : Text;
    category : Text;
    rating : Float;
    reviewCount : Nat;
    badge : ?Text;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.title, p2.title);
    };
  };

  let products = Map.fromIter<Nat, Product>(
    [
      (1, { id = 1; title = "Geometric Wall Art"; description = "Modern geometric prints to enhance your living space."; price = "\u{20B9}2,499"; imageUrl = "https://images.example.com/wallart.jpg"; amazonLink = "https://amazon.in/product/1"; category = "Home Decor"; rating = 4.7; reviewCount = 120; badge = ?("Best Seller"); }),
      (2, { id = 2; title = "Smart WiFi Plug"; description = "Control your devices remotely with this smart plug."; price = "\u{20B9}1,649"; imageUrl = "https://images.example.com/wifiplug.jpg"; amazonLink = "https://amazon.in/product/2"; category = "Tech Gadgets"; rating = 4.4; reviewCount = 250; badge = null; }),
      (3, { id = 3; title = "Stainless Steel Knife Set"; description = "Durable kitchen knives with ergonomic handles."; price = "\u{20B9}3,299"; imageUrl = "https://images.example.com/knifeset.jpg"; amazonLink = "https://amazon.in/product/3"; category = "Kitchen Essentials"; rating = 4.8; reviewCount = 85; badge = ?("Hot Deal"); }),
      (4, { id = 4; title = "Bohemian Throw Blanket"; description = "Cozy and stylish throw blanket for any room."; price = "\u{20B9}2,099"; imageUrl = "https://images.example.com/blanket.jpg"; amazonLink = "https://amazon.in/product/4"; category = "Home Decor"; rating = 4.6; reviewCount = 60; badge = null; }),
      (5, { id = 5; title = "Bluetooth Earbuds"; description = "Wireless earbuds with noise cancellation."; price = "\u{20B9}4,999"; imageUrl = "https://images.example.com/earbuds.jpg"; amazonLink = "https://amazon.in/product/5"; category = "Tech Gadgets"; rating = 4.2; reviewCount = 400; badge = ?("Best Seller"); }),
      (6, { id = 6; title = "2-in-1 Hair Straightener"; description = "Versatile styling tool for straight and wavy hair."; price = "\u{20B9}2,999"; imageUrl = "https://images.example.com/straightener.jpg"; amazonLink = "https://amazon.in/product/6"; category = "Beauty & Wellness"; rating = 4.5; reviewCount = 180; badge = null; }),
      (7, { id = 7; title = "Retro Sneakers"; description = "Fashionable sneakers with retro design elements."; price = "\u{20B9}4,149"; imageUrl = "https://images.example.com/sneakers.jpg"; amazonLink = "https://amazon.in/product/7"; category = "Men's Fashion"; rating = 4.3; reviewCount = 95; badge = null; }),
      (8, { id = 8; title = "Insulated Travel Mug"; description = "Keeps drinks hot or cold for hours on the go."; price = "\u{20B9}1,579"; imageUrl = "https://images.example.com/travelmug.jpg"; amazonLink = "https://amazon.in/product/8"; category = "Kitchen Essentials"; rating = 4.7; reviewCount = 150; badge = null; }),
      (9, { id = 9; title = "Cordless Drill"; description = "Powerful and lightweight cordless drill for home projects."; price = "\u{20B9}4,999"; imageUrl = "https://images.example.com/drill.jpg"; amazonLink = "https://amazon.in/product/9"; category = "Tech Gadgets"; rating = 4.6; reviewCount = 350; badge = null; }),
      (10, { id = 10; title = "Outdoor Portable Grill"; description = "Compact charcoal grill for camping trips."; price = "\u{20B9}2,499"; imageUrl = "https://images.example.com/grill.jpg"; amazonLink = "https://amazon.in/product/10"; category = "Outdoors"; rating = 4.2; reviewCount = 65; badge = ?("Hot Deal"); }),
      (11, { id = 11; title = "Woven Fringe Cardigan"; description = "Lightweight summer cardigan with fringe details."; price = "\u{20B9}2,899"; imageUrl = "https://images.example.com/cardigan.jpg"; amazonLink = "https://amazon.in/product/11"; category = "Women's Fashion"; rating = 4.5; reviewCount = 80; badge = null; }),
      (12, { id = 12; title = "Aromatherapy Diffuser"; description = "Ultrasonic diffuser for essential oils."; price = "\u{20B9}2,319"; imageUrl = "https://images.example.com/diffuser.jpg"; amazonLink = "https://amazon.in/product/12"; category = "Beauty & Wellness"; rating = 4.8; reviewCount = 200; badge = ?("Best Seller"); }),
    ].values(),
  );

  public query func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(p) { p.category == category }).sort();
  };

  public query func getAllCategories() : async [Text] {
    let categorySet = Map.empty<Text, ()>();
    products.values().forEach(
      func(p) { categorySet.add(p.category, ()); }
    );
    categorySet.keys().toArray().sort();
  };
};
