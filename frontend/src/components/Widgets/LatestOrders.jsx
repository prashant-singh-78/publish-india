import React from 'react';
import Card, { CardTitle, CardHeader, CardContent } from '../ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../ui/Table';
import Badge from '../ui/Badge';

const LatestOrders = () => {
  const orders = [
    { id: 'ORD-001', project: 'React Admin Template', amount: '$49.00', status: 'Completed', date: '2 mins ago' },
    { id: 'ORD-002', project: 'SaaS Landing Page', amount: '$29.00', status: 'Completed', date: '1 hour ago' },
    { id: 'ORD-003', project: 'E-commerce API', amount: '$99.00', status: 'Pending', date: '3 hours ago' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Orders</CardTitle>
      </CardHeader>
      <CardContent style={{ padding: 0 }}>
        <Table>
          <TableHeader>
            <TableRow hover={false}>
              <TableHead>Project</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <div style={{ fontWeight: 500 }}>{order.project}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{order.id}</div>
                </TableCell>
                <TableCell style={{ fontWeight: 600 }}>{order.amount}</TableCell>
                <TableCell>
                  <Badge variant={order.status === 'Completed' ? 'success' : 'warning'}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell style={{ color: 'var(--muted)' }}>{order.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default LatestOrders;
