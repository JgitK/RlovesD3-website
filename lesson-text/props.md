Props
Components become truly powerful when you can pass data and options to them. That's what props are for.
In this lesson, you'll learn how to make components configurable and reusable by passing different values as props.
Members only
15 minutes read
The problem
In the previous lesson we saw how components can be composed together to build a user interface without duplicating code.
But you probably want to pass some options to those components. For instance, you might want to render the first barplot in green, the second in blue, and the third in red.
The solution
This is possible thanks to a concept called props. Check the live example below:
App.js
Barplot.jsx
Rectangle.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
import Barplot from "./Barplot";

const App = () => {
  return (
    <div style={{ display: "flex", gap: 24 }}>
      <Barplot color="mediumseagreen" />
      <Barplot color="dodgerblue" />
      <Barplot color="tomato" />
    </div>
  );
};

export default App;


Open Sandbox
If you check the App component, it still calls Barplot three times. But now a color prop is passed to each one!

Now look at the Barplot component. It accepts one argument called props. This is an object where each property corresponds to one of the props passed to the component. Here, props.color holds the color value.

That color is then passed down to the Rectangle component. This is a fundamental pattern in React: props travel from the top to the bottom of the component tree. It's often called prop drilling.
Watch this as a video

Building the barplot step by step with props
Destructuring
Writing props.color everywhere works, but it gets verbose when a component accepts many props. JavaScript has a feature called destructuring that lets you extract properties from an object directly in the function signature.
Instead of writing:
const Barplot = (props) => {
  return <Rectangle color={props.color} />;
};
You can write:
const Barplot = ({ color }) => {
  return <Rectangle color={color} />;
};
The curly braces in ({ color }) mean: "take the color property out of the props object and make it available as a variable." The result is exactly the same — it's just shorter and easier to read.
Here is the same sandbox as above, rewritten with destructuring. The behavior is identical:
App.js
Barplot.jsx
Rectangle.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
import Barplot from "./Barplot";

const App = () => {
  return (
    <div style={{ display: "flex", gap: 24 }}>
      <Barplot color="mediumseagreen" />
      <Barplot color="dodgerblue" />
      <Barplot color="tomato" />
    </div>
  );
};

export default App;


Open Sandbox
This is the style you'll see in most React codebases, and the one we'll use for the rest of this course.
More props
A component can accept as many props as you need. Let's add a value prop to Rectangle that controls its width. Now each bar can represent an actual data value!
We also pass a data prop to Barplot: an array of numbers sorted in decreasing order. The Barplot loops through the array and renders one Rectangle per value.
App.js
Barplot.jsx
Rectangle.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
import Barplot from "./Barplot";

const App = () => {
  return (
    <div style={{ display: "flex", gap: 24 }}>
      <Barplot
        color="mediumseagreen"
        data={[220, 180, 140, 90, 50]}
      />
      <Barplot
        color="dodgerblue"
        data={[200, 160, 120, 80, 40]}
      />
      <Barplot
        color="tomato"
        data={[240, 190, 130, 70, 30]}
      />
    </div>
  );
};

export default App;


Open Sandbox
We're getting close to a real chart! Each rectangle's width is driven by data, each barplot has its own color, and the whole thing is built from just three small, reusable components.

1
Pass an opacity prop
ToDo
To Do
The Scatterplot component renders 10 circles. It already reads props.opacity to set each circle's opacity.
In App.js, pass an opacity prop with a value of 0.5 to make the circles semi-transparent.
Why it matters
Props let you configure a component from the outside. Here, the Scatterplot component already accepts an opacity prop — you just need to pass a value when calling it. This is the most basic way to use props.
Practice
Solution
App.js
Scatterplot.jsx
1
2
3
4
5
6
7
8
9
10
import Scatterplot from "./Scatterplot";

export default function App() {
  return (
    <div>
      <h3>My scatterplot</h3>
      <Scatterplot />
    </div>
  );
}


Open Sandbox
Failed
Done
🎉


Use the color prop
ToDo
To Do
The App component passes a color prop to <Square />. But the square is always gray!
Open Square.jsx and fix it so that the square actually uses the color prop for its background color.
Why it matters
A common beginner mistake: you pass a prop to a component but forget to actually use it inside. The prop arrives in the props object, but nothing happens unless you reference it in your JSX.
Practice
Solution
App.js
Square.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
14
const Square = (props) => {
  return (
    <div
      style={{
        width: 100,
        height: 100,
        backgroundColor: "gray",
        borderRadius: 4,
      }}
    />
  );
};

export default Square;

Open Sandbox
Failed
Done
🎉

3
Add a rotation prop
ToDo
To Do
Add a new rotation prop to the Square component so it can be rotated.
In App.js, pass rotation={45} to rotate the square by 45 degrees.
Hint: in CSS, you can rotate an element with transform: "rotate(45deg)".
Why it matters
So far you've been using props that already existed. But in real projects, you decide what props a component accepts. This exercise practices the full workflow: adding a new prop to a component and passing it from the parent.
Practice
Solution
App.js
Square.jsx
1
2
3
4
5
6
7
8
9
import Square from "./Square";

export default function App() {
  return (
    <div style={{ padding: 60 }}>
      <Square color="dodgerblue" />
    </div>
  );
}

Open Sandbox
Failed
Done
🎉

4
Add a title prop
ToDo
To Do
The App calls <Scatterplot /> three times. Right now they all display the same hardcoded "Title".
Add a title prop to the Scatterplot component and use it to display the title.
In App.js, pass a different title to each: "Paris", "London", and "Berlin".
Why it matters
This is the core reason props exist: you can reuse the same component multiple times, each with different data. Without props, all three scatterplots would show the same hardcoded title — defeating the purpose of components.
Practice
Solution
App.js
Scatterplot.jsx
1
2
3
4
5
6
7
8
9
10
11
import Scatterplot from "./Scatterplot";

export default function App() {
  return (
    <div style={{ display: "flex", gap: 40, padding: 20 }}>
      <Scatterplot />
      <Scatterplot />
      <Scatterplot />
    </div>
  );
}


Open Sandbox
Failed
Done
🎉

5
Refactor to destructuring
ToDo
To Do
The Badge component uses props.color, props.size, and props.label everywhere.
Refactor it to use destructuring: ({ color, size, label }) instead of (props).
The result should look and work exactly the same — just cleaner code.
Why it matters
Writing props.color, props.size, props.label everywhere gets verbose. Destructuring lets you extract these values directly in the function signature. This is the style used in most React codebases.
Practice
Solution
App.js
Badge.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
const Badge = (props) => {
  return (
    <div
      style={{
        width: props.size,
        height: props.size,
        borderRadius: "50%",
        backgroundColor: props.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: "bold",
        fontSize: props.size / 3,
      }}
    >
      {props.label}
    </div>
  );
};

export default Badge;


Open Sandbox
Failed
Done
🎉

6
Pass a data array prop
ToDo
To Do
The Scatterplot component has its data hardcoded inside. Move the data array to App.js.
Pass it as a data prop to Scatterplot.
Update Scatterplot to read from props.data instead of its local variable.
Don't worry about the key prop on each circle — we'll explain it in the next lesson!
Why it matters
In data visualization, the data should live outside the chart component. The component receives it as a prop and renders it. This separation makes the same component reusable with any dataset.
Practice
Solution
App.js
Scatterplot.jsx
1
2
3
4
5
6
7
8
9
import Scatterplot from "./Scatterplot";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <Scatterplot />
    </div>
  );
}


Open Sandbox
Failed
Done
🎉

7
Prop drilling
ToDo
To Do
App passes a color prop to Barplot. But the bars are still gray!
Thread the color prop through: make Barplot pass it down to each Rectangle, and make Rectangle use it.
Why it matters
In real apps, props often need to travel through multiple levels of components. App passes a prop to Barplot, which passes it to Rectangle. This is called prop drilling — a fundamental pattern in React.
Practice
Solution
App.js
Barplot.jsx
Rectangle.jsx
1
2
3
4
5
6
7
8
9
10
11
import Barplot from "./Barplot";

export default function App() {
  return (
    <div style={{ display: "flex", gap: 24, padding: 20 }}>
      <Barplot color="mediumseagreen" />
      <Barplot color="dodgerblue" />
      <Barplot color="tomato" />
    </div>
  );
}


Open Sandbox
Failed
Done
🎉

8
Bug hunt: misspelled prop
ToDo
To Do
The App passes a color prop to Circle, but the circle is not colored.
Find and fix the bug. Look carefully at the spelling!
Why it matters
Misspelled prop names are one of the most common React bugs — and one of the hardest to spot. Nothing crashes. No error message. The prop is just undefined and the component silently falls back to its default behavior.
Practice
Solution
App.js
Circle.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
14
const Circle = (props) => {
  return (
    <div
      style={{
        width: 80,
        height: 80,
        borderRadius: "50%",
        backgroundColor: props.colour,
      }}
    />
  );
};

export default Circle;

Open Sandbox
Failed
Done
🎉

9
Default prop value
ToDo
To Do
The first two circles pass a size prop, but the third one doesn't — and it disappears because size is undefined.
Fix the Circle component so that size defaults to 40 when not provided.
Hint: use destructuring with a default value.
Why it matters
Sometimes a prop is optional. You want a sensible default when the caller doesn't provide it. Destructuring with a default value like ({ size = 40 }) is the cleanest way to handle this in React.
Practice
Solution
App.js
Circle.jsx
1
2
3
4
5
6
7
8
9
10
11
12
13
14
const Circle = ({ size, color }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
      }}
    />
  );
};

export default Circle;


Open Sandbox
Failed
Done
🎉