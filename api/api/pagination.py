class PaginationClass:
    def __init__(self,prev,next,current):
        self.prev=prev
        self.next=next
        self.current=current

    @property
    def getDict(self):
        data={'prev':self.prev,'next':self.next,'current':self.current}
        return data