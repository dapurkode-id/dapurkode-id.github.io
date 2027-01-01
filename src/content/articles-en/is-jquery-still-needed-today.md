---
original: src/content/articles/apakah-jquery-masih-diperlukan-untuk-saat-ini.md
title: Is jQuery still needed today?
description: jQuery is a JavaScript library that most web developers have used to work with HTML through the DOM. Here are the reasons behind my answer to whether it is still needed.
tags:
  - Website Development
---
jQuery is a JavaScript library, and who doesn't know it? Most web developers would choose it to help them work with HTML through the DOM (Document Object Model). Before I start, I want to say that I have great respect for the jQuery team, who for a decade have helped many web developers, including me, create their work. Here are the reasons behind my answer to whether jQuery is still needed.

## Why jQuery is not needed

jQuery is a JavaScript library, which means every line of code in it is written in plain JavaScript. So it is already clear that we can do DOM-related tasks directly in plain JavaScript, without an extra library.

Here is a simple example, when we want to know whether the browser has finished loading all HTML elements.

__jQuery__
```js
$(document).ready(function(){
    // other code
});
```
__Vanilla JS (plain JavaScript)__
```js
document.addEventListener('DOMContentLoaded', function(){
    // other code
});
```

As you can see, the plain JavaScript version is also simple, although slightly longer than the jQuery one.

As explained earlier, jQuery is an extra library. To use jQuery code, we have to add that library to our project, like this:

```html
<script src="https://code.jquery.com/jquery-3.5.1.slim.js"></script>
```

Did you know that the jQuery library has more than 2,000 lines of code? This of course affects website performance. In the example above, just to find out whether the browser has loaded all HTML elements, more than 2,000 lines of code have to run first. With plain JavaScript, the browser does not need to run any extra code, because it already understands plain JavaScript directly.

For a simple performance test, look at the code below.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <script src="https://code.jquery.com/jquery-3.5.1.slim.js"></script>
    <script>
        // jQuery code
        $(document).ready(function () {
            console.log('DOM ready from jQuery');
        });
 
        // JavaScript code
        document.addEventListener('DOMContentLoaded', function(){
            console.log('DOM ready from plain JavaScript');
        })
    </script>
</body>
</html>
```

When I ran this code in a browser, the console showed the log from the plain JavaScript lines first. So using jQuery does slow a website down, although not significantly.

![Loading time benchmark of jQuery and vanilla JS](@media/artikel/benchmark-jquery.jpg)

This was a simple experiment. If you still have doubts, you can read [this post](https://medium.com/@trombino.marco/you-might-not-need-jquery-a-2018-performance-case-study-aa6531d0b0c3), which has more credible tests of jQuery performance.

### Conclusion
So is jQuery still needed today? In my opinion, it is not. All the tasks the library helps with can be done directly in plain JavaScript. One website that is very helpful for beginners who want to start moving from jQuery to plain JavaScript is [this one](https://youmightnotneedjquery.com/).
