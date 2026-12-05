from django.shortcuts import render

# Create your views here.
def show_invoices(request):
    data = {
        'customer_name': "outside the box",
        'all_invoices': [
            {'number': 1, "Name":"Insyya"},
            {'number': 2, "Name":" Nafeesa "},
            {'number': 3, "Name":" Fou-Sha"}
        ],
        'all_name': [    
            {'name': 'Insyya', 'number': 1},
            {'name': 'Nafeesa', 'number': 2}]
    }
    return render(request, 'invoices.html', data)