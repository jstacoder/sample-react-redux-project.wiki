#how to add a new page

To add a new page it takes a few steps:
1. you need to define a Component for the page, either functional or classical
2. If you want the page to be linked in the nav bar you need to add a link in the Navbar component
3. If your page will have a form, or any other data specific to the page that you need to manage, you need to add an entry into the state tree 
4. Finally you need to add it inside of a `<Route />` element in the `<Router />` declaration 


So lets walk through adding a page with a little task manager, to get an idea of adding a page as well as adding
things to the redux store.

##Defining a component

In the react documentation it says unless you need lifecycle hooks, or state management (outside of redux) you should define your
custom components as functions, So we will start with a functional component. Once we need a class, it is very easy to convert. 


1. First add a new directory in `PROJECT/src/components` to house our components code. since were making a little todo list ill call it `todos`

    $ mkdir PROJECT/src/components/todos

2. now add an `index.jsx` file with our basic page, i will use `react-bootstrap` to make it look nice

`PROJECT/src/components/todos/index.jsx`
```javascript:jsx
    import React from 'react';
    import { 
        Grid, Row, Col, Well, 
        Form, FormControl, 
        ControlLabel, Tabs, 
        Tab, Checkbox, PageHeader
    } from 'react-bootstrap';

    const TodoPage = (props) =>{
        return (
            <Grid>
                <Row>
                    <Col xs={12}>
                        <PageHeader>Todo List</PageHeader>
                    </Col>
                </Row>
            </Grid>
        );
    }
                 
```

3. now we just need to add this component to our nav, add these lines into `PROJECT/components/navigation/index.jsx`:
```javascript:jsx
    <LinkContainer to='/todos'>
        <NavItem>
            Todos
        </NavItem>
    </LinkContainer>
```

4. and finally add it to our app, add these lines to `PROJECT/components/app/index.jsx`:
```javascript:jsx
    <Route path='/todos' render={props =>(
        <TodoList />
    )}>
```
 and all done
