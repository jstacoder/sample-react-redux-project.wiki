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
                <Col xs={12} sm={6} md={4} lg={3}>
                    <Tabs defaultActiveKey='all' animation={false} id='tab-example'>
                        <Tab eventKey='all' title='all todos'>All Todos</Tab>
                        <Tab eventKey='complete' title='complete todos'>Complete Todos</Tab>
                        <Tab eventKey='deleted' title='deleted todos'>Deleted Todos</Tab>
                        <Tab eventKey='incomplete' title='todos'>New Todos</Tab>
                    </Tabs>
                </Col>
            </Row>
        </Grid>
    );
};

export default TodoPage
