from django.shortcuts import render

# Create your views here.
def Forum(request):
    return render(request, 'Forum/forum.html')
