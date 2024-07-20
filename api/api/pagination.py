from rest_framework import pagination
from rest_framework.response import Response

class PaginationClass:
    def __init__(self,prev,next,current,range):
        self.prev=prev
        self.next=next
        self.current=current
        self.range=range

    @property
    def getDict(self):
        data={'prev':self.prev,'next':self.next,'current':self.current,'range':self.range}
        return data

class ViewsetsPagination(pagination.PageNumberPagination):
    page_size = 20
    def get_paginated_response(self, data):
        return Response({
            'pagination':{
                'next': self.get_next_link(),
                'previous': self.get_previous_link(),
                'current': self.page.number,
                # 'range': self.django_paginator_class.get_elided_page_range(self,number=self.page.number, on_each_side=3)
                'range': self.page.paginator.get_elided_page_range(number=self.page.number, on_each_side=3)
            },
            'results': data
        })